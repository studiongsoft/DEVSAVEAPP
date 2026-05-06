#!/usr/bin/env node
/* ============================================================================
 * build-tokens.js
 * ----------------------------------------------------------------------------
 * Derives tokens.css (web) and tokens.js (React Native) from tokens.json.
 *
 * USAGE
 *   node build/build-tokens.js              # generates tokens/tokens.css and tokens/tokens.js
 *   node build/build-tokens.js --check      # exits non-zero if outputs would change (CI use)
 *
 * INPUTS
 *   tokens/tokens.json  — canonical source of truth (studio edits this)
 *
 * OUTPUTS
 *   tokens/tokens.css   — CSS custom properties (--token-name)
 *   tokens/tokens.js    — JS module export (tokens.color.brand.primary)
 *
 * RULES
 *   - Length values become "Npx" in CSS, raw numbers in JS.
 *   - Color values stay as strings in both.
 *   - Shadow tokens emit a "web" string for CSS box-shadow and an "rn" object
 *     for React Native's shadowColor/shadowOffset/etc + elevation.
 *   - Keys with $comment or $schema are ignored for output but preserved as
 *     reference in the source file.
 * ============================================================================ */

'use strict';

const fs = require('fs');
const path = require('path');

const ROOT       = path.resolve(__dirname, '..');
const SRC_JSON   = path.join(ROOT, 'tokens', 'tokens.json');
const OUT_CSS    = path.join(ROOT, 'tokens', 'tokens.css');
const OUT_JS     = path.join(ROOT, 'tokens', 'tokens.js');
const CHECK_MODE = process.argv.includes('--check');

const LENGTH_CATEGORIES = new Set([
  'spacing', 'radius', 'borderWidth', 'controlSize',
  'fontSize', 'layout',
]);

function isMetaKey(key) {
  return key.startsWith('$') || key === 'meta' || key === 'rules' || key === 'consumers' || key === 'carveOuts';
}

function kebab(s) {
  return s
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/_/g, '-')
    .toLowerCase();
}

/* ----------------------------------------------------------------------------
 * CSS GENERATION
 * -------------------------------------------------------------------------- */

function lengthToCss(value) {
  if (typeof value !== 'number') return value;
  if (value === 0) return '0';
  return value + 'px';
}

function emitCssVar(parts, value, lines) {
  const varName = '--' + parts.map(kebab).join('-');
  lines.push(`  ${varName}: ${value};`);
}

function walkForCss(obj, parts, lines, opts) {
  for (const [key, value] of Object.entries(obj)) {
    if (isMetaKey(key)) continue;

    const nextParts = [...parts, key];

    if (key === 'shadow' && parts.length === 0) {
      // Shadows: emit only the .web string per shadow.
      for (const [shadowName, shadowDef] of Object.entries(value)) {
        if (isMetaKey(shadowName)) continue;
        if (shadowDef && typeof shadowDef === 'object' && typeof shadowDef.web === 'string') {
          emitCssVar(['shadow', shadowName], shadowDef.web, lines);
        }
      }
      continue;
    }

    if (key === 'fontFamily' && parts.length === 0) {
      for (const [familyName, familyValue] of Object.entries(value)) {
        if (isMetaKey(familyName)) continue;
        const stack = Array.isArray(familyValue)
          ? familyValue.map(f => /\s/.test(f) ? `'${f}'` : f).join(', ')
          : familyValue;
        emitCssVar(['font-family', familyName], stack, lines);
      }
      continue;
    }

    if (key === 'easing' && parts[0] === 'motion') {
      for (const [easingName, points] of Object.entries(value)) {
        if (isMetaKey(easingName)) continue;
        const cubic = `cubic-bezier(${points.join(', ')})`;
        emitCssVar(['easing', easingName], cubic, lines);
      }
      continue;
    }

    if (key === 'durationMs' && parts[0] === 'motion') {
      for (const [durName, ms] of Object.entries(value)) {
        if (isMetaKey(durName)) continue;
        emitCssVar(['duration', durName], ms + 'ms', lines);
      }
      continue;
    }

    if (key === 'letterSpacing' && parts.length === 0) {
      for (const [name, num] of Object.entries(value)) {
        if (isMetaKey(name)) continue;
        const val = num === 0 ? '0' : num + 'px';
        emitCssVar(['letter-spacing', name], val, lines);
      }
      continue;
    }

    if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      walkForCss(value, nextParts, lines, opts);
      continue;
    }

    // Leaf value
    let outValue;
    const topCategory = nextParts[0];

    if (LENGTH_CATEGORIES.has(topCategory) && typeof value === 'number') {
      outValue = lengthToCss(value);
    } else if (topCategory === 'opacity' || topCategory === 'lineHeight' || topCategory === 'fontWeight') {
      outValue = String(value);
    } else if (topCategory === 'focusRing' && key === 'width') {
      outValue = value + 'px';
    } else if (topCategory === 'focusRing' && key === 'offset') {
      outValue = value + 'px';
    } else if (topCategory === 'focusRing' && key === 'color') {
      outValue = value;
    } else {
      outValue = String(value);
    }

    emitCssVar(nextParts, outValue, lines);
  }
}

function generateCss(tokens) {
  const lines = [];
  lines.push('/* ============================================================================');
  lines.push(' * tokens.css — derived from tokens.json');
  lines.push(' * ----------------------------------------------------------------------------');
  lines.push(' * DO NOT EDIT. Regenerate via: node build/build-tokens.js');
  lines.push(' * ========================================================================== */');
  lines.push('');
  lines.push(':root {');

  // Emit each top-level category as a labeled section.
  for (const [topKey, topValue] of Object.entries(tokens)) {
    if (isMetaKey(topKey)) continue;

    lines.push('');
    lines.push('  /* === ' + topKey.toUpperCase() + ' === */');
    walkForCss({ [topKey]: topValue }, [], lines, {});
  }

  // Emit transition compounds for convenience.
  lines.push('');
  lines.push('  /* === TRANSITION COMPOUNDS === */');
  lines.push('  --transition-fast:   all var(--duration-fast)   var(--easing-standard);');
  lines.push('  --transition-base:   all var(--duration-base)   var(--easing-standard);');
  lines.push('  --transition-slow:   all var(--duration-slow)   var(--easing-standard);');
  lines.push('  --transition-spring: all var(--duration-spring) var(--easing-spring);');

  lines.push('}');
  lines.push('');

  return lines.join('\n');
}

/* ----------------------------------------------------------------------------
 * JS GENERATION
 * -------------------------------------------------------------------------- */

function jsValue(value, indent) {
  if (value === null) return 'null';
  if (typeof value === 'string') return JSON.stringify(value);
  if (typeof value === 'number') return String(value);
  if (typeof value === 'boolean') return String(value);
  if (Array.isArray(value)) {
    return '[' + value.map(v => jsValue(v, indent)).join(', ') + ']';
  }
  if (typeof value === 'object') {
    const inner = indent + '  ';
    const entries = Object.entries(value)
      .filter(([k]) => !isMetaKey(k))
      .map(([k, v]) => {
        const key = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(k) ? k : JSON.stringify(k);
        return `${inner}${key}: ${jsValue(v, inner)}`;
      });
    return '{\n' + entries.join(',\n') + ',\n' + indent + '}';
  }
  return 'undefined';
}

function generateJs(tokens) {
  // Build a clean RN-shaped object: shadows expand to { web, rn } so RN
  // consumers spread tokens.shadow.sm.rn into their styles.
  const out = {};

  for (const [topKey, topValue] of Object.entries(tokens)) {
    if (isMetaKey(topKey)) continue;
    if (topKey === 'shadow') {
      out.shadow = {};
      for (const [name, def] of Object.entries(topValue)) {
        if (isMetaKey(name)) continue;
        out.shadow[name] = {
          web: def.web,
          rn: {
            shadowColor: def.color,
            shadowOffset: { width: def.offsetX, height: def.offsetY },
            shadowOpacity: extractOpacityFromRgba(def.color),
            shadowRadius: def.blur,
            elevation: def.elevation || 0,
          },
        };
      }
      continue;
    }
    if (topKey === 'fontFamily') {
      // RN only consumes a single family name. Take the first entry from each stack.
      out.fontFamily = {};
      for (const [k, v] of Object.entries(topValue)) {
        out.fontFamily[k] = Array.isArray(v) ? v[0] : v;
      }
      continue;
    }
    if (topKey === 'fontWeight') {
      // RN consumes font weights as strings.
      out.fontWeight = {};
      for (const [k, v] of Object.entries(topValue)) {
        out.fontWeight[k] = String(v);
      }
      continue;
    }
    out[topKey] = topValue;
  }

  const body = jsValue(out, '');

  return [
    '/* ============================================================================',
    ' * tokens.js — derived from tokens.json',
    ' * ----------------------------------------------------------------------------',
    ' * DO NOT EDIT. Regenerate via: node build/build-tokens.js',
    ' * ========================================================================== */',
    '',
    'export const tokens = ' + body + ';',
    '',
    'export default tokens;',
    '',
  ].join('\n');
}

function extractOpacityFromRgba(rgba) {
  const match = /rgba?\([^,]+,[^,]+,[^,]+,\s*([\d.]+)\s*\)/.exec(rgba || '');
  return match ? parseFloat(match[1]) : 1;
}

/* ----------------------------------------------------------------------------
 * RUN
 * -------------------------------------------------------------------------- */

function main() {
  const raw = fs.readFileSync(SRC_JSON, 'utf8');
  const tokens = JSON.parse(raw);

  const css = generateCss(tokens);
  const js  = generateJs(tokens);

  if (CHECK_MODE) {
    let drift = false;
    for (const [file, content] of [[OUT_CSS, css], [OUT_JS, js]]) {
      const existing = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null;
      if (existing !== content) {
        console.error(`DRIFT: ${path.relative(ROOT, file)} would change. Run build-tokens.js.`);
        drift = true;
      }
    }
    process.exit(drift ? 1 : 0);
  }

  fs.writeFileSync(OUT_CSS, css);
  fs.writeFileSync(OUT_JS,  js);
  console.log('Wrote', path.relative(ROOT, OUT_CSS));
  console.log('Wrote', path.relative(ROOT, OUT_JS));
}

main();
