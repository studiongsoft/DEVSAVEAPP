/* ============================================
   SCREEN – Expired
   ============================================ */

function renderExpired() {
  return `
  ${headerHTML(false)}
  <div class="screen-content">
    ${renderStatusHero({
      variant: 'expired',
      icon: statusIcons.expired,
      title: 'Reservation expired',
      subtitle: `Your reservation at <strong>${state.selectedStore?.name || 'the store'}</strong> has expired. The item may still be available — check nearby stores.`,
    })}

    ${renderReservationCard({
      className: 'animate-in animate-in-delay-1',
      rows: [
        [{ label: 'Item', value: state.selectedProduct?.name || '—' }, { label: 'Status', value: '<span class="badge badge-expired">Expired</span>' }],
      ],
    })}

    <div class="gap-spacer"></div>
  </div>

  ${renderBottomBar([
    {
      id: 'search-again-btn',
      className: 'btn btn-primary',
      attrs: { 'data-action': 'reset-and-search' },
      ariaLabel: 'Search again',
      icon: icons.search,
      label: 'Search again',
    },
    {
      id: 'check-alternatives-btn',
      className: 'btn btn-ghost btn-sm',
      attrs: { 'data-action': 'navigate', 'data-screen': 'results' },
      ariaLabel: 'Check nearby alternatives',
      label: 'Check nearby alternatives',
    },
  ], { animate: 'animate-in' })}`;
}
