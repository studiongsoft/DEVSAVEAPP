/* ============================================
   SCREEN – Pending
   ============================================ */

function renderPending() {
  const store = state.selectedStore;
  const p = state.selectedProduct;

  return `
  ${headerHTML(false)}
  <div class="screen-content">
    ${renderStatusHero({
      variant: 'pending',
      extraIconClass: 'pulsing-ring',
      icon: statusIcons.pending,
      title: 'Reservation request sent',
      subtitle: `We've sent your request to <strong>${store?.name || 'the store'}</strong>. We'll update you as soon as the store responds.`,
    })}

    ${renderReservationCard({
      className: 'animate-in animate-in-delay-1',
      rows: [
        [{ label: 'Product', value: p?.name || '—' }, { label: 'Size', value: state.selectedSize || '—' }],
        [{ label: 'Store', value: store?.name || '—' }, { label: 'Distance', value: store?.distance || '—' }],
      ],
      footer: '<span class="badge badge-pending">Pending confirmation</span>',
    })}

    <p class="pending-copy animate-in animate-in-delay-2">
      Typical response time: 2–5 minutes
    </p>

    <div class="gap-spacer"></div>
  </div>

  ${renderBottomBar([
    {
      id: 'view-status-btn',
      className: 'btn btn-primary',
      attrs: { 'data-action': 'confirm-reservation' },
      ariaLabel: 'Simulate store confirmation',
      icon: icons.check,
      label: 'Simulate: Store confirms',
    },
    {
      id: 'continue-browse-btn',
      className: 'btn btn-ghost btn-sm',
      attrs: { 'data-action': 'navigate', 'data-screen': 'results' },
      ariaLabel: 'Continue browsing',
      label: 'Continue browsing',
    },
  ], { animate: 'animate-in animate-in-delay-3' })}`;
}
