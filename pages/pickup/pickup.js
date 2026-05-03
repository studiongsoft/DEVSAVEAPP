/* ============================================
   SCREEN – Pickup Details
   ============================================ */

function renderPickup() {
  const store = state.selectedStore;
  const product = state.selectedProduct;
  const storeOffers = getProductOffers(product, store);
  const code = state.pickupCode || 'R-4872';
  const expiryTime = state.reservationExpiry || getExpiryTime();

  return `
  ${headerHTML(true)}
  <div class="screen-content pickup-screen">
    <!-- Status header -->
    <div class="pickup-header-row">
      <h1 class="section-title">Pickup details</h1>
      <span class="badge badge-confirmed">✓ Confirmed</span>
    </div>

    <!-- Store info -->
    ${renderInfoCard({
      className: 'reservation-card-offset',
      items: [
        {
          icon: icons.store,
          iconClass: 'semantic-icon-success',
          label: 'Store',
          value: store?.name || 'Azrieli Mall',
          meta: store?.address || '1 Azrieli Center, Tel Aviv',
        },
        {
          icon: icons.clock,
          iconClass: 'semantic-icon-warning',
          label: 'Reserved until',
          value: `${expiryTime} today`,
        },
      ],
    })}

    <!-- Pickup Code -->
    ${renderPickupCode(code)}

    ${storeOffers.length ? `
    <!-- Offers -->
    <div class="section-block section-block--bordered section-block--large-top">
      <p class="section-heading">Special offers in this store</p>
      <p class="section-copy">Available for ${product?.brand || 'this brand'} pickup visitors</p>
    </div>
    <div class="stack-list" role="list" aria-label="Store offers">
      ${storeOffers.map(o => renderOfferCard(o)).join('')}
    </div>
    ` : ''}

    <div class="gap-spacer"></div>
  </div>

  ${renderBottomBar([
    {
      id: 'navigate-btn-pickup',
      className: 'btn btn-primary',
      attrs: { 'data-action': 'show-toast', 'data-message': 'Opening maps navigation…' },
      ariaLabel: 'Navigate to store',
      icon: icons.navigate,
      label: 'Navigate to store',
    },
  ])}`;
}
