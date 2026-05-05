/* ============================================
   COMPONENT – Store Card
   ============================================ */

function storeCardStockLabel(stock) {
  switch (stock) {
    case 'low_stock':
      return 'Low stock';
    case 'unavailable':
      return 'Out of stock';
    default:
      return 'In stock';
  }
}

function renderStoreCard(store) {
  const isSelected = state.selectedStore && state.selectedStore.id === store.id;
  const isUnavailable = !store.open && store.stock === 'unavailable';
  const storeTitle = escapeHtml(store.name);
  const openLabel = store.open ? 'Open' : 'Closed';
  const stock = store.stock || 'in_stock';
  const stockLabel = storeCardStockLabel(stock);
  const stockMod = stock === 'low_stock' ? ' store-card__stock-line--low'
    : stock === 'unavailable' ? ' store-card__stock-line--out'
      : '';

  return `
  <div class="store-card${isSelected ? ' selected' : ''}${isUnavailable ? ' unavailable' : ''}"
       id="store-card-${store.id}"
       ${isUnavailable ? '' : `data-action="select-store" data-store-id="${store.id}"`}
       role="listitem"
       aria-label="${storeTitle}, ${escapeHtml(store.address)}, ${openLabel}, ${stockLabel}, ${escapeHtml(store.distance)} away${isSelected ? ', selected' : ''}"
       aria-selected="${isSelected}">

    <div class="store-card__body">
      <div class="store-card__main">
        <div class="store-card-name">${storeTitle}</div>
        <div class="store-card__details">
          <p class="store-card__address">${escapeHtml(store.address)}</p>
          <span class="store-card__meta-line store-card__meta-line--hours">${escapeHtml(store.hours)}</span>
          <span class="store-card__meta-line store-card__stock-line${stockMod}">${stockLabel}</span>
        </div>
      </div>
      <div class="store-card__aside">
        <span class="store-card__status store-card__status--${store.open ? 'open' : 'closed'}">${openLabel}</span>
        <div class="store-card-distance">
          <svg class="store-card-distance__pin" width="14" height="12" viewBox="0 0 14 12" fill="none" aria-hidden="true" focusable="false">
            <path d="M7 1.15C4.9 1.15 3.2 2.84 3.2 4.94C3.2 7.67 7 10.85 7 10.85C7 10.85 10.8 7.67 10.8 4.94C10.8 2.84 9.1 1.15 7 1.15Z" stroke="currentColor" stroke-width="1.15"/>
            <circle cx="7" cy="4.95" r="1.2" fill="currentColor"/>
          </svg>
          <span>${escapeHtml(store.distance)} away</span>
        </div>
      </div>
    </div>
  </div>`;
}
