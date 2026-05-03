/* ============================================
   COMPONENT – Store Card
   ============================================ */

function renderStoreCard(store) {
  const isSelected = state.selectedStore && state.selectedStore.id === store.id;
  const isUnavailable = !store.open && store.stock === 'unavailable';
  const stockClass = store.stock === 'in_stock' ? 'badge-in-stock' : 'badge-low-stock';
  const stockText = store.stock === 'in_stock' ? 'In stock' : 'Low stock';

  return `
  <div class="store-card${isSelected ? ' selected' : ''}${isUnavailable ? ' unavailable' : ''}"
       id="store-card-${store.id}"
       ${isUnavailable ? '' : `data-action="select-store" data-store-id="${store.id}"`}
       role="listitem"
       aria-label="${store.name}, ${store.distance} away${isSelected ? ', selected' : ''}"
       aria-selected="${isSelected}">

    <div class="selected-indicator" aria-hidden="true">
      ${renderIcon('check', 'app-icon store-card-check-icon')}
    </div>

    <div class="store-card-header">
      <div class="store-card-info">
        <div class="store-card-name">${store.name}</div>
        <div class="store-card-address">${store.address}</div>
      </div>
      <div class="store-card-right">
        <div class="store-card-distance">
          ${renderIcon('location', 'app-icon store-card-location-icon')}
          ${store.distance}
        </div>
        <span class="badge ${stockClass}">${stockText}</span>
      </div>
    </div>

    <div class="store-card-footer">
      <div>
        <span class="badge store-card-small-badge${store.open ? ' badge-confirmed' : ' badge-rejected'}">
          ${store.open ? '● Open' : '✕ Closed'}
        </span>
        <span class="store-card-hours store-card-hours-offset">${store.hours}</span>
      </div>
      <div class="store-card-muted">
        Sizes: ${store.sizesAvailable.join(', ')}
      </div>
    </div>
  </div>`;
}
