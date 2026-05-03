/* ============================================
   SCREEN – Confirmed
   ============================================ */

function renderConfirmed() {
  const store = state.selectedStore;
  const p = state.selectedProduct;
  const expiryTime = state.reservationExpiry || getExpiryTime();

  return `
  ${headerHTML(false)}
  <div class="screen-content">
    ${renderStatusHero({
      variant: 'confirmed',
      icon: statusIcons.confirmed,
      title: 'Reservation confirmed',
      subtitle: 'Your item is being held at the store.',
      highlight: `Held for you until ${expiryTime}`,
    })}

    <!-- Countdown -->
    <div class="countdown-wrap animate-in animate-in-delay-1" id="countdown-wrap">
      ${renderIcon('clock', 'app-icon countdown-icon')}
      <div>
        <div class="countdown-text" id="countdown-display" aria-live="polite">59:00 remaining</div>
        <div class="countdown-label">Reservation expires at ${expiryTime}</div>
      </div>
    </div>

    <!-- Reservation Details -->
    ${renderReservationCard({
      className: 'animate-in animate-in-delay-2 confirmation-card-offset',
      rows: [
        [{ label: 'Store', value: store?.name || '—' }, { label: 'Distance', value: store?.distance || '—' }],
        [{ label: 'Item', value: p?.name || '—' }, { label: 'Size', value: state.selectedSize || '—' }],
      ],
      address: store?.address || '',
    })}

    <div class="gap-spacer"></div>
  </div>

  ${renderBottomBar([
    {
      id: 'navigate-store-btn',
      className: 'btn btn-primary',
      attrs: { 'data-action': 'navigate', 'data-screen': 'pickup' },
      ariaLabel: 'View pickup details',
      icon: icons.navigate,
      label: 'Navigate to store',
    },
    {
      id: 'pickup-code-btn',
      className: 'btn btn-secondary btn-sm',
      attrs: { 'data-action': 'navigate', 'data-screen': 'pickup' },
      ariaLabel: 'View pickup code',
      label: 'View pickup details',
    },
  ], { animate: 'animate-in' })}`;
}
