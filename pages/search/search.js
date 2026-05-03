/* ============================================
   SCREEN – Search
   ============================================ */

function renderSearch() {
  const quickCategories = [
    { label: 'Dresses', icon: 'dress' },
    { label: 'Tops', icon: 'top' },
    { label: 'Shoes', icon: 'shoes' },
    { label: 'Bags', icon: 'bag' },
    { label: 'Jackets', icon: 'jacket' },
    { label: 'Skirts', icon: 'skirt' },
    { label: 'Jeans', icon: 'jeans' },
    { label: 'Accessories', icon: 'accessories' },
  ];
  const visibleQuickCategories = state.quickCategoriesExpanded
    ? quickCategories
    : quickCategories.slice(0, 4);
  const locationMode = state.searchLocationMode || 'current';
  const escapedSearchAddress = escapeHtml(state.searchAddress || '');
  const locationSummary = locationMode === 'address'
    ? `${state.searchAddress || 'Address'} · ${state.radiusKm} km radius`
    : `Around my location · ${state.radiusKm} km radius`;

  return `
  ${headerHTML(false)}
  <div class="screen-content search-page">

    <div class="search-page__container">
      <header class="search-page__header">
        <h1 class="search-page__title">Search</h1>
        <p class="search-page__subtitle">Find fashion items at nearby stores</p>
      </header>

      <div class="search-wrap search-page__search-wrap${state.searchQuery.trim() ? ' search-wrap--has-clear' : ''}">
        <span class="search-icon-left">${icons.search}</span>
        <input
          type="text"
          class="search-input"
          id="search-query-input"
          placeholder="Search for an item..."
          value="${escapeHtml(state.searchQuery)}"
          aria-label="Search for an item"
          autocomplete="off"
        >
        ${state.searchQuery.trim() ? `
        <button type="button" class="search-clear-btn field-clear-btn" data-action="clear-search-query" aria-label="Clear search text">×</button>
        ` : ''}
      </div>

      <section class="search-page__filters" aria-label="Quick categories">
        <p class="filter-label">Quick categories</p>
        <div class="search-page__chips" id="quick-categories" role="radiogroup" aria-label="Category filters">
      ${visibleQuickCategories.map(c => `
        <button class="chip chip--lg${state.selectedCategories.includes(c.label) ? ' chip--active' : ''}"
             id="cat-btn-${c.label.toLowerCase()}"
             data-action="toggle-category"
             data-category="${c.label}"
             role="radio"
             aria-label="${c.label}"
             aria-checked="${state.selectedCategories.includes(c.label)}">
          ${icons[c.icon]} ${c.label}
        </button>
      `).join('')}
        </div>
        <button
          class="quick-categories-toggle"
          data-action="toggle-quick-categories"
          aria-expanded="${state.quickCategoriesExpanded}">
          ${state.quickCategoriesExpanded ? 'Show less' : 'Show more'}
        </button>
      </section>
    </div>

    <!-- Filters Section -->
    <div class="filter-section">

      ${renderFilterGroup({
        label: 'Gender',
        optionsHtml: renderChipOptions({
          options: ['Women', 'Men', 'Kids', 'Unisex'],
          isActive: value => state.selectedGender === value,
          action: 'select-gender',
          dataName: 'gender',
        }),
      })}

      ${renderFilterGroup({
        label: 'Size',
        optionsHtml: renderChipOptions({
          options: ['XS','S','M','L','XL','2XL'],
          isActive: value => state.selectedSizes.includes(value),
          action: 'toggle-size',
          dataName: 'size',
          getLabel: value => value,
        }),
      })}

      <div class="filter-group">
        <p class="filter-label">Max price</p>
        <div class="price-range price-range--single">
          <div class="price-input-wrap${String(state.priceMax).trim() ? ' price-input-wrap--has-clear' : ''}">
            <input type="number" class="price-input" id="price-max" placeholder="Max $" value="${state.priceMax}" aria-label="Maximum price" min="0" step="1">
            ${String(state.priceMax).trim() ? `
            <button type="button" class="price-clear-btn field-clear-btn" data-action="clear-price-max" aria-label="Clear maximum price">×</button>
            ` : ''}
          </div>
        </div>
      </div>

      <div class="filter-group">
        <p class="filter-label">Location</p>
        <div class="filter-options search-location-mode" role="radiogroup" aria-label="Search location">
          <button
            class="filter-opt chip chip--sm${locationMode === 'current' ? ' selected chip--active' : ''}"
            data-action="select-search-location-mode"
            data-location-mode="current"
            aria-label="Search around my location"
            aria-pressed="${locationMode === 'current'}">
            ${icons.location} My location
          </button>
          <button
            class="filter-opt chip chip--sm${locationMode === 'address' ? ' selected chip--active' : ''}"
            data-action="select-search-location-mode"
            data-location-mode="address"
            aria-label="Search by address"
            aria-pressed="${locationMode === 'address'}">
            Address
          </button>
        </div>

        <label class="search-address-card${locationMode === 'address' ? '' : ' search-address-card--disabled'}">
          <span class="search-address-card__label">Address or city</span>
          <input
            type="text"
            class="search-address-card__input"
            id="search-address-input"
            placeholder="Kfar Saba"
            value="${escapedSearchAddress}"
            aria-label="Address or city"
            autocomplete="street-address"
            ${locationMode === 'address' ? '' : 'disabled'}
          >
        </label>
        <p class="search-location-summary">${escapeHtml(locationSummary)}</p>
      </div>

      ${renderFilterGroup({
        label: 'Search radius',
        optionsHtml: `<div class="filter-wrap search-radius-row">${renderSearchRadiusRowInnerHTML({ inputId: 'search-radius-custom-input' })}</div>`,
      })}
    </div>

    <!-- Recent Searches -->
    <div class="recent-searches-header">
      <p class="filter-label">Recent searches</p>
    </div>
    <div class="recent-searches">
      ${state.recentSearches.length ? state.recentSearches.map(q => `
        <div class="recent-item" role="group">
          <button type="button" class="recent-item-main" data-action="set-search" data-query="${escapeHtml(q)}" aria-label="Search for ${escapeHtml(q)}">
            <span class="recent-item-icon">${icons.search}</span>
            <span class="recent-item-text">${escapeHtml(q)}</span>
            <span class="recent-item-arrow" aria-hidden="true">↗</span>
          </button>
          <button type="button" class="recent-item-clear field-clear-btn" data-action="remove-recent-search" data-query="${escapeHtml(q)}" aria-label="Remove ${escapeHtml(q)} from recent">×</button>
        </div>
      `).join('') : `
        <p class="recent-searches-empty">No recent searches</p>
      `}
    </div>

    <div class="gap-spacer"></div>
  </div>

  <!-- Bottom action bar -->
  ${renderBottomBar([
    {
      id: 'search-submit-btn',
      className: 'btn btn-primary button button--primary button--lg button--block',
      attrs: { 'data-action': 'submit-search' },
      ariaLabel: 'Search nearby',
      icon: icons.search,
      label: 'Search nearby',
    },
  ], {
    footer: `<p id="search-validation-msg" class="validation-message" role="alert">
      Enter a product or choose a category
    </p>`,
  })}`;
}
