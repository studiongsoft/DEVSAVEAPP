/* ============================================
   COMPONENT – Filter Group
   ============================================ */

function renderFilterGroup({ label, optionsHtml, className = '' }) {
  return `
  <div class="filter-group ${className}">
    <p class="filter-label">${label}</p>
    ${optionsHtml}
  </div>`;
}

function renderFilterChip({
  label,
  value,
  active,
  action,
  dataName,
  className = '',
  role = '',
  ariaChecked = null,
  ariaPressed = null,
  icon = '',
}) {
  const labelSafe = escapeHtml(label);
  const valueSafe = escapeHtml(value);
  const roleAttr = role ? ` role="${role}"` : '';
  const checkedAttr = ariaChecked == null ? '' : ` aria-checked="${ariaChecked}"`;
  const pressed = ariaPressed == null ? active : ariaPressed;

  return `
      <button type="button"
              class="filter-opt chip chip--filter chip--sm${active ? ' selected chip--active' : ''}${className ? ` ${className}` : ''}"
              data-action="${action}"
              data-${dataName}="${valueSafe}"
              aria-label="${labelSafe}"
              aria-pressed="${pressed}"${roleAttr}${checkedAttr}>
        ${icon ? `${icon} ` : ''}${labelSafe}
      </button>`;
}

function renderChipOptions({ options, isActive, action, dataName, getLabel = item => item }) {
  return `
  <div class="filter-options">
    ${options.map(option => {
      const value = typeof option === 'object' ? option.value : option;
      const label = getLabel(option);
      const active = isActive(value);
      return renderFilterChip({ label, value, active, action, dataName });
    }).join('')}
  </div>`;
}
