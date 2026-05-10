/**
 * One-time splitter: reads ../../styles.css (from handoff/build), writes ../css/sections/*.css
 * and ../css/styles.css with @imports in original order.
 */
const fs = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '../..');
const handoffRoot = path.resolve(__dirname, '..');
const srcPath = path.join(repoRoot, 'prototype', 'styles.css');
const outDir = path.join(handoffRoot, 'css', 'sections');

const src = fs.readFileSync(srcPath, 'utf8');
const re = /\n\/\* ={10,}\n   ([^\n]+)\n   ={10,} \*\/\n/g;
const matches = [...src.matchAll(new RegExp(re.source, 'g'))];
if (matches.length === 0) {
  console.error('No section markers found');
  process.exit(1);
}

fs.mkdirSync(outDir, { recursive: true });
const files = [];

const slug = (t) =>
  t
    .trim()
    .replace(/[^a-z0-9]+/gi, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase();

// Before first section
const firstStart = matches[0].index;
const rootContent = src.slice(0, firstStart);
const rootFile = path.join(outDir, '00-root-base.css');
fs.writeFileSync(rootFile, rootContent.trimEnd() + '\n');
files.push('sections/00-root-base.css');

for (let i = 0; i < matches.length; i += 1) {
  const start = matches[i].index;
  const end = i + 1 < matches.length ? matches[i + 1].index : src.length;
  const name = `${String(i + 1).padStart(2, '0')}-${slug(matches[i][1])}`;
  const content = src.slice(start, end);
  const file = path.join(outDir, `${name}.css`);
  fs.writeFileSync(file, content.trimEnd() + '\n');
  files.push(`sections/${name}.css`);
}

const styleOut = path.join(handoffRoot, 'css', 'styles.css');
const header =
  '/* Assembled from split sections; cascade order matches root prototype styles.css */\n';
const body = files.map((f) => `@import url('${f}');`).join('\n');
fs.writeFileSync(styleOut, `${header}@import url('../tokens/tokens.css');\n${body}\n`);

console.log('Wrote', files.length, 'CSS files under handoff/css/');
