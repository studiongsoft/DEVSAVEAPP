/* ============================================
   SCREEN – Search Results
   ============================================ */

function renderResults() {
  const allChips = [
    state.searchQuery && `"${state.searchQuery}"`,
    ...state.selectedCategories,
    state.selectedGender,
    ...state.selectedSizes.map(s => `Size ${s}`),
  ].filter(Boolean);

  const exactProducts = PRODUCTS.filter(p => p.matchType === 'exact');
  const similarProducts = PRODUCTS.filter(p => p.matchType === 'similar');

  return `
  ${headerHTML(true)}

  <!-- Query bar -->
  <div class="query-bar">
    <div class="query-info">
      <span class="query-count">${PRODUCTS.length} items found nearby</span>
      <button class="query-edit" onclick="navigate('search')" aria-label="Edit search">Edit search</button>
    </div>
    <div class="chips-row" role="list" aria-label="Active filters">
      ${allChips.map(chip => `
        <div class="chip filter-active" role="listitem">
          ${chip}
          <span class="chip-remove" aria-label="Remove ${chip}">✕</span>
        </div>
      `).join('')}
    </div>
  </div>

  <!-- Sort bar -->
  <div class="sort-bar">
    <span class="sort-label">Sort by</span>
    <div class="sort-options" role="group" aria-label="Sort options">
      <button class="sort-opt active" id="sort-best" onclick="setSort('best')" aria-pressed="true">Best match</button>
      <button class="sort-opt" id="sort-closest" onclick="setSort('closest')" aria-pressed="false">Closest</button>
      <button class="sort-opt" id="sort-price" onclick="setSort('price')" aria-pressed="false">Price ↑</button>
    </div>
  </div>

  <div class="screen-content">
    <!-- Exact matches -->
    <div style="padding:16px 20px 8px;">
      <p style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:var(--ink-400);">Exact matches</p>
    </div>
    <div class="product-grid" role="list" aria-label="Exact matching products">
      ${exactProducts.map(p => renderProductCard(p)).join('')}
    </div>

    <!-- Similar items -->
    <div style="padding:16px 20px 8px;border-top:1px solid var(--ink-100);margin-top:8px;">
      <p style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:var(--ink-400);">Similar items</p>
    </div>
    <div class="product-grid" role="list" aria-label="Similar products">
      ${similarProducts.map(p => renderProductCard(p)).join('')}
    </div>
    <div class="gap-spacer"></div>
  </div>`;
}
