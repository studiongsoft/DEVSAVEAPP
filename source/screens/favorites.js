/* ============================================
   SCREEN – Favorites
   ============================================ */

function renderFavorites() {
  const savedProducts = PRODUCTS.filter(p => p.isFav);

  return `
  ${headerHTML(true)}
  <div class="screen-content">
    <div class="section-header">
      <h1 class="section-title">My saved items</h1>
      <p class="section-subtitle">${savedProducts.length ? `${savedProducts.length} items saved to your favorites.` : 'Items you save will appear here.'}</p>
    </div>

    ${savedProducts.length ? `
      <div class="product-grid" role="list" aria-label="Saved products">
        ${savedProducts.map(p => renderProductCard(p)).join('')}
      </div>
    ` : `
      <div class="empty-state animate-in" style="padding-top:48px;">
        <div class="empty-state-icon">♡</div>
        <h1 class="empty-state-title">No saved items yet</h1>
        <p class="empty-state-subtitle">Tap Save on products you like and they will be kept here.</p>
        <div class="empty-state-actions">
          <button class="btn btn-primary" onclick="navigate('results')" aria-label="Browse products">
            Browse products
          </button>
        </div>
      </div>
    `}
  </div>`;
}
