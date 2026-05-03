/* ============================================
   SCREEN – Choose Store
   ============================================ */

function renderChooseStore() {
  const p = state.selectedProduct;
  const selectedStore = state.selectedStore;
  const hasSelected = !!selectedStore;

  return `
  ${headerHTML(true)}
  <div class="screen-content">
    <div class="section-header">
      <h1 class="section-title section-title--with-store-icon">${icons.store}<span class="section-title__text">Reserve your item — pick a store below</span></h1>
      <p class="section-subtitle">
        ${p ? `${p.name} · Size ${state.selectedSize}` : ''}${p && state.selectedSize ? ` is available in the stores below` : ''}
      </p>
    </div>

    <div class="stack-list stack-list--loose" role="list" aria-label="Available stores">
      ${STORE_LIST.map(store => renderStoreCard(store)).join('')}
    </div>

    <div class="gap-spacer"></div>
  </div>

  ${renderBottomBar([
    hasSelected
      ? {
        id: 'send-reservation-btn',
        className: 'btn btn-primary',
        attrs: { 'data-action': 'send-reservation' },
        ariaLabel: `Send reservation request to ${selectedStore.name}`,
        icon: '',
        label: 'SAVE',
      }
      : {
        id: 'send-reservation-btn',
        className: 'btn btn-primary disabled',
        attrs: { 'data-action': 'show-store-required' },
        disabled: true,
        ariaLabel: 'Select a store to reserve',
        icon: icons.store,
        label: '',
      },
  ])}`;
}
