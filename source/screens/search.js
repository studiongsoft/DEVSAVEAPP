/* ============================================
   SCREEN – Search
   ============================================ */

function renderSearch() {
  return `
  ${headerHTML(false)}
  <div class="screen-content">

    <div class="search-hero">
      <div class="search-wrap" style="margin-bottom:20px;">
        <span class="search-icon-left">${icons.search}</span>
        <input
          type="text"
          class="search-input"
          id="search-query-input"
          placeholder="Search for an item..."
          value="${state.searchQuery}"
          aria-label="Search for an item"
          autocomplete="off"
        >
      </div>
    </div>

    <div style="padding:0 20px 16px;">
      <p class="filter-label">Quick categories</p>
    </div>
    <div class="quick-categories" id="quick-categories">
      ${[
        { label: 'Dresses', emoji: '👗', color: '#2A2A2A' },
        { label: 'Tops', emoji: '👕', color: '#8B7355' },
        { label: 'Shoes', emoji: '👠', color: '#C8927A' },
        { label: 'Bags', emoji: '👜', color: '#4A6741' },
        { label: 'Jackets', emoji: '🧥', color: '#3A4A6B' },
        { label: 'Skirts', emoji: '🩱', color: '#8B4A6B' },
        { label: 'Jeans', emoji: '👖', color: '#2D4B8E' },
        { label: 'Accessories', emoji: '💍', color: '#6B5E4E' },
      ].map((c, i) => `
        <div class="quick-cat${state.selectedCategories.includes(c.label) ? ' selected' : ''}"
             id="cat-btn-${c.label.toLowerCase()}"
             onclick="toggleCategory('${c.label}')"
             role="button"
             aria-label="${c.label}"
             aria-pressed="${state.selectedCategories.includes(c.label)}">
          <div class="quick-cat-icon" style="background:${c.color}22;">
            <span style="font-size:26px;">${c.emoji}</span>
          </div>
          <span class="quick-cat-label">${c.label}</span>
        </div>
      `).join('')}
    </div>

    <!-- Filters Section -->
    <div style="border-top:1px solid var(--ink-100);margin-top:8px;">

      <div class="filter-group">
        <p class="filter-label">Gender</p>
        <div class="filter-options">
          ${['Women', 'Men', 'Kids', 'Unisex'].map(g => `
            <button class="filter-opt${state.selectedGender === g ? ' selected' : ''}"
                    id="gender-${g.toLowerCase()}"
                    onclick="selectGender('${g}')"
                    aria-label="${g}" aria-pressed="${state.selectedGender === g}">
              ${g}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="filter-group">
        <p class="filter-label">Size</p>
        <div class="filter-options">
          ${['XS','S','M','L','XL','2XL'].map(s => `
            <button class="filter-opt${state.selectedSizes.includes(s) ? ' selected' : ''}"
                    id="size-filter-${s}"
                    onclick="toggleSize('${s}')"
                    aria-label="Size ${s}" aria-pressed="${state.selectedSizes.includes(s)}">
              ${s}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="filter-group">
        <p class="filter-label">Price range</p>
        <div class="price-range">
          <input type="number" class="price-input" id="price-min" placeholder="Min $" value="${state.priceMin}" aria-label="Minimum price">
          <span class="price-separator">—</span>
          <input type="number" class="price-input" id="price-max" placeholder="Max $" value="${state.priceMax}" aria-label="Maximum price">
        </div>
      </div>

      <div class="filter-group">
        <p class="filter-label">Search radius</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${[1,2,5,10,20].map(r => `
            <button class="filter-opt${state.radiusKm === r ? ' selected' : ''}"
                    id="radius-${r}"
                    onclick="selectRadius(${r})"
                    aria-label="${r} km radius" aria-pressed="${state.radiusKm === r}">
              ${r} km
            </button>
          `).join('')}
        </div>
      </div>
    </div>

    <!-- Recent Searches -->
    <div style="padding:0 20px 8px; margin-top:4px;">
      <p class="filter-label">Recent searches</p>
    </div>
    <div class="recent-searches">
      ${['Black midi dress', 'Nike sneakers', 'Leather tote bag'].map(q => `
        <div class="recent-item" onclick="setSearch('${q}')" role="button" aria-label="Search for ${q}">
          <span style="color:var(--ink-300);flex-shrink:0;">${icons.search}</span>
          <span class="recent-item-text">${q}</span>
          <span style="color:var(--ink-200);" aria-hidden="true">↗</span>
        </div>
      `).join('')}
    </div>

    <div class="gap-spacer"></div>
  </div>

  <!-- Bottom action bar -->
  <div class="bottom-bar">
    <button class="btn btn-primary" id="search-submit-btn" onclick="submitSearch()" aria-label="Search nearby">
      ${icons.search}
      Search nearby
    </button>
    <p id="search-validation-msg" style="color:var(--save-red);font-size:13px;text-align:center;display:none;" role="alert">
      Enter a product or choose a category
    </p>
  </div>`;
}
