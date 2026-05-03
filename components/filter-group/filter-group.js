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

function renderChipOptions({ options, isActive, action, dataName, getLabel = item => item }) {
  return `
  <div class="filter-options">
    ${options.map(option => {
      const value = typeof option === 'object' ? option.value : option;
      const label = getLabel(option);
      const active = isActive(value);
      return `
      <button class="filter-opt chip chip--sm${active ? ' selected chip--active' : ''}"
              data-action="${action}"
              data-${dataName}="${value}"
              aria-label="${label}" aria-pressed="${active}">
        ${label}
      </button>`;
    }).join('')}
  </div>`;
}
