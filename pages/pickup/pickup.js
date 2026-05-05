/* ============================================
   SCREEN – Pickup Details
   ============================================ */

function renderPickup() {
  const store = state.selectedStore;
  const code = state.pickupCode || 'R-4872';
  const expiryTime = state.reservationExpiry || getExpiryTime();
  const storeName = escapeHtml(store?.name || 'Selected store');
  const storeAddress = escapeHtml(store?.address || 'Store address');
  const reservedUntil = `${escapeHtml(expiryTime)} today`;

  return `
  ${headerHTML(true)}
  <div class="screen-content pickup-screen">
    <div class="pickup-header-row">
      <h1 class="section-title">Pickup details</h1>
      <span class="pickup-confirmed-pill"><span>Confirmed</span></span>
    </div>

    ${renderInfoCard({
      className: 'reservation-card-offset',
      items: [
        {
          icon: icons.store,
          iconClass: '',
          label: 'Store',
          value: storeName,
          meta: storeAddress,
        },
        {
          icon: icons.receipt,
          iconClass: '',
          label: 'Reserved until',
          value: reservedUntil,
        },
      ],
    })}

    ${renderPickupCode(code)}
  </div>

  ${renderBottomBar([
    {
      id: 'navigate-to-store-btn',
      className: 'btn btn-primary button button--primary button--lg button--block',
      attrs: { 'data-action': 'show-toast', 'data-message': 'Opening maps navigation...' },
      ariaLabel: 'Navigate to store',
      label: 'Navigate to store',
    },
  ])}`;
}
