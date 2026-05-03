/* ============================================
   SCREEN – Search Results
   ============================================ */

function renderResults() {
  const locationLabel = state.searchLocationMode === 'address' && state.searchAddress
    ? `${state.searchAddress} · ${state.radiusKm} km radius`
    : `My location · ${state.radiusKm} km radius`;

  const chips = [];
  if (state.searchQuery.trim()) {
    chips.push({ type: 'query', label: `"${state.searchQuery}"` });
  }
  state.selectedCategories.forEach(cat => {
    chips.push({ type: 'category', label: cat, filterValue: cat });
  });
  if (state.selectedGender) {
    chips.push({ type: 'gender', label: state.selectedGender, filterValue: state.selectedGender });
  }
  state.selectedSizes.forEach(s => {
    chips.push({ type: 'size', label: `Size ${s}`, filterValue: s });
  });
  chips.push({ type: 'location', label: locationLabel });

  const chipsRowHtml = chips.map(chip => {
    const labelSafe = escapeHtml(chip.label);
    const valueAttr = chip.filterValue != null && String(chip.filterValue) !== ''
      ? ` data-filter-value="${escapeHtml(String(chip.filterValue))}"`
      : '';
    return `
        <div class="chip filter-active" role="listitem">
          ${labelSafe}
          <button type="button" class="chip-remove" data-action="remove-results-filter" data-filter-type="${chip.type}"${valueAttr} aria-label="Remove filter ${labelSafe}">✕</button>
        </div>`;
  }).join('');

  let filtered = filterProductsForResults();
  const sortMode = state.resultsSort || 'best';
  if (sortMode === 'price') {
    filtered = filtered.slice().sort((a, b) => a.price - b.price);
  } else if (sortMode === 'closest') {
    filtered = filtered.slice().sort(
      (a, b) => nearestDistToMeters(a.nearestDist) - nearestDistToMeters(b.nearestDist),
    );
  }
  const exactProducts = filtered.filter(p => p.matchType === 'exact');
  const similarProducts = filtered.filter(p => p.matchType === 'similar');
  const isGrid = state.resultsViewMode === 'grid';
  const feedMod = isGrid ? ' product-feed--grid' : '';

  const sortVal = state.resultsSort || 'best';
  const sortSel = (value, label) =>
    `<option value="${value}"${sortVal === value ? ' selected' : ''}>${label}</option>`;

  const iconList = `<svg class="results-toolbar__glyph" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="6" width="16" height="3.25" rx="1" fill="currentColor"/><rect x="4" y="14.75" width="16" height="3.25" rx="1" fill="currentColor"/></svg>`;
  const iconGrid = `<svg class="results-toolbar__glyph" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="6.5" height="6.5" rx="1" fill="currentColor"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1" fill="currentColor"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1" fill="currentColor"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1" fill="currentColor"/></svg>`;
  const chevronDown = `<svg class="results-toolbar__chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  const listHtml = !filtered.length
    ? `
    <div class="section-block">
      ${renderEmptyState({
        icon: icons.search,
        title: 'No items match',
        subtitle: 'Try removing a filter or edit your search.',
        className: 'empty-state-offset',
        actions: [
          { className: 'btn btn-primary', attrs: { 'data-action': 'navigate', 'data-screen': 'search' }, ariaLabel: 'Edit search', label: 'Edit search' },
        ],
      })}
    </div>`
    : `
    <!-- Exact matches -->
    <div class="section-block">
      <p class="filter-label">Exact matches</p>
    </div>
    <div class="product-feed${feedMod}" role="list" aria-label="Exact matching products">
      ${exactProducts.map(p => renderProductCard(p)).join('')}
    </div>

    <!-- Similar items -->
    <div class="section-block section-block--bordered">
      <p class="filter-label">Similar items</p>
    </div>
    <div class="product-feed${feedMod}" role="list" aria-label="Similar products">
      ${similarProducts.map(p => renderProductCard(p)).join('')}
    </div>`;

  return `
  ${headerHTML(true)}

  <!-- Query bar -->
  <div class="query-bar">
    <div class="query-info">
      <span class="query-count">${filtered.length} items found within ${state.radiusKm} km</span>
      <div class="query-info-actions">
        <button type="button" class="query-filter" data-action="navigate" data-screen="search" aria-label="Edit filters" title="Filters">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M4 6h16M8 12h8M10 18h10" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/><circle cx="18" cy="6" r="2" fill="currentColor"/><circle cx="5" cy="12" r="2" fill="currentColor"/><circle cx="7" cy="18" r="2" fill="currentColor"/></svg>
        </button>
        <button class="query-edit" data-action="navigate" data-screen="search" aria-label="Edit search">Edit search</button>
      </div>
    </div>
    <div class="chips-row" role="list" aria-label="Active filters">
      ${chipsRowHtml}
    </div>
  </div>

  <!-- Sort + view (toolbar) — English only; filter chips live in query bar + Edit search -->
  <div class="results-toolbar" lang="en" translate="no">
    <div class="results-toolbar__sort">
      <label class="results-toolbar__sort-box" for="results-sort-select">
        ${chevronDown}
        <select id="results-sort-select" class="results-toolbar__sort-select" aria-label="Sort results by">
          ${sortSel('best', 'Best match')}
          ${sortSel('closest', 'Closest')}
          ${sortSel('price', 'Price ↑')}
        </select>
      </label>
    </div>

    <div class="results-toolbar__view" role="group" aria-label="Results layout">
      <button type="button"
        class="results-toolbar__view-btn${!isGrid ? ' results-toolbar__view-btn--active' : ''}"
        data-action="set-results-view"
        data-view="list"
        aria-pressed="${!isGrid}"
        aria-label="List view">
        ${iconList}
      </button>
      <button type="button"
        class="results-toolbar__view-btn${isGrid ? ' results-toolbar__view-btn--active' : ''}"
        data-action="set-results-view"
        data-view="grid"
        aria-pressed="${isGrid}"
        aria-label="Grid view">
        ${iconGrid}
      </button>
    </div>
  </div>

  <div class="screen-content">
    ${listHtml}
    <div class="gap-spacer"></div>
  </div>`;
}
