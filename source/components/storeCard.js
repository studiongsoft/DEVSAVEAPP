/* ============================================
   COMPONENT – Store Card
   ============================================ */

function renderStoreCard(store) {
  const viewingCsvOnly = isCsvProduct(state.selectedProduct);
  const isSelected = state.selectedStore && state.selectedStore.id === store.id;
  const isUnavailable = !viewingCsvOnly && !store.open && store.stock === 'unavailable';
  const stockClass = store.stock === 'in_stock' ? 'badge-in-stock' : 'badge-low-stock';
  const stockText = store.stock === 'in_stock' ? 'In stock' : 'Low stock';

  return `
  <div class="store-card${!viewingCsvOnly && isSelected ? ' selected' : ''}${isUnavailable ? ' unavailable' : ''}"
       id="store-card-${store.id}"
       onclick="${isUnavailable || viewingCsvOnly ? '' : `selectStore('${store.id}')`}"
       role="listitem"
       aria-label="${store.name}, ${store.distance} away${!viewingCsvOnly && isSelected ? ', selected' : ''}"
       aria-selected="${!viewingCsvOnly && isSelected}">

    <div class="selected-indicator" aria-hidden="true">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3">
        <path d="m4.5 12.75 6 6 9-13.5"/>
      </svg>
    </div>

    <div class="store-card-header">
      <div class="store-card-info">
        <div class="store-card-name">${store.name}</div>
        <div class="store-card-address">${store.address}</div>
      </div>
      <div class="store-card-right">
        <div class="store-card-distance">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--save-red)" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          ${store.distance}
        </div>
        <span class="badge ${stockClass}">${stockText}</span>
      </div>
    </div>

    <div class="store-card-footer">
      <div>
        <span class="badge${store.open ? ' badge-confirmed' : ' badge-rejected'}" style="font-size:11px;">
          ${store.open ? '● Open' : '✕ Closed'}
        </span>
        <span class="store-card-hours" style="margin-left:8px;">${store.hours}</span>
      </div>
      <div style="font-size:12px;color:var(--ink-400);">
        ${viewingCsvOnly ? 'Store details available' : `Sizes: ${store.sizesAvailable.join(', ')}`}
      </div>
    </div>
  </div>`;
}
