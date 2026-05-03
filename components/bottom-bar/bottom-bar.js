/* ============================================
   COMPONENT – Bottom Bar
   ============================================ */

function renderDataAttrs(attrs = {}) {
  return Object.entries(attrs)
    .filter(([, value]) => value !== undefined && value !== null && value !== false)
    .map(([key, value]) => `${key}="${String(value)}"`)
    .join(' ');
}

function renderActionButton(action) {
  const iconOnly = Boolean(action.icon) && !String(action.label || '').trim();
  const composedClass = `${action.className || 'btn btn-primary'}${iconOnly ? ' btn--icon-only' : ''}`.trim();
  return `
  <button
    class="${composedClass}"
    ${action.id ? `id="${action.id}"` : ''}
    ${renderDataAttrs(action.attrs)}
    ${action.ariaLabel ? `aria-label="${action.ariaLabel}"` : ''}
    ${action.disabled ? 'aria-disabled="true"' : ''}>
    ${action.icon || ''}${action.label}
  </button>`;
}

function renderBottomBar(actions, options = {}) {
  const rowClass = options.row ? 'bottom-bar-row' : '';
  const content = actions.map(renderActionButton).join('');

  return `
  <div class="bottom-bar${options.animate ? ` ${options.animate}` : ''}">
    ${rowClass ? `<div class="${rowClass}">${content}</div>` : content}
    ${options.footer || ''}
  </div>`;
}
