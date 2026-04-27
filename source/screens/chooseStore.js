/* ============================================
   SCREEN – Choose Store
   ============================================ */

function renderChooseStore() {
  const p = state.selectedProduct;
  const selectedStore = state.selectedStore;
  const hasSelected = !!selectedStore;
  const isCsv = isCsvProduct(p);

  return `
  ${headerHTML(true)}
  <div class="screen-content">
    <div class="section-header">
      <h1 class="section-title">${isCsv ? 'Nearby stores' : 'Choose a store to reserve your item'}</h1>
      <p class="section-subtitle">
        ${isCsv
          ? `${p?.name || 'This item'} is available to view in nearby stores.`
          : `${p ? `${p.name} · Size ${state.selectedSize}` : ''}${p && state.selectedSize ? ` is available in the stores below` : ''}`}
      </p>
    </div>

    <div style="padding:0 20px;display:flex;flex-direction:column;gap:12px;" role="list" aria-label="Available stores">
      ${STORE_LIST.map(store => renderStoreCard(store)).join('')}
    </div>

    <div class="gap-spacer"></div>
  </div>

  ${isCsv ? `
  <div class="bottom-bar">
    <button
      class="btn btn-ghost btn-sm disabled"
      aria-disabled="true"
      aria-label="Reservation unavailable for this item">
      Viewing only, no reservation
    </button>
  </div>
  ` : `
  <div class="bottom-bar">
    <button
      class="btn btn-primary${!hasSelected ? ' disabled' : ''}"
      id="send-reservation-btn"
      onclick="${hasSelected ? 'sendReservationRequest()' : 'showStoreRequired()'}"
      ${!hasSelected ? 'aria-disabled="true"' : ''}
      aria-label="${hasSelected ? `Send reservation request to ${selectedStore.name}` : 'Select a store to reserve'}">
      ${icons.store}
      ${hasSelected ? `Reserve at ${selectedStore.name}` : 'Select a store to continue'}
    </button>
  </div>`}`;
}
