/* ============================================
   SCREEN – Rejected
   ============================================ */

function renderRejected() {
  const store = state.selectedStore;
  return `
  ${headerHTML(false)}
  <div class="screen-content">
    ${renderStatusHero({
      variant: 'rejected',
      icon: statusIcons.rejected,
      title: 'Reservation not confirmed',
      subtitle: `We couldn't reserve this item at <strong>${store?.name || 'the store'}</strong>. It may no longer be available in your selected size.`,
    })}

    <div class="stack-list stack-list--loose animate-in animate-in-delay-1">
      <p class="section-heading">Try another option</p>
      ${STORE_LIST.filter(s => s.id !== (state.selectedStore?.id)).slice(0, 2).map(store => renderStoreCard(store)).join('')}
    </div>

    <div class="gap-spacer"></div>
  </div>

  ${renderBottomBar([
    {
      id: 'try-store-btn',
      className: 'btn btn-primary',
      attrs: { 'data-action': 'navigate', 'data-screen': 'chooseStore' },
      ariaLabel: 'Try another nearby store',
      icon: icons.store,
      label: '',
    },
    {
      id: 'see-similar-btn',
      className: 'btn btn-secondary',
      attrs: { 'data-action': 'navigate', 'data-screen': 'results' },
      ariaLabel: 'See similar items',
      label: 'See similar',
    },
  ], { animate: 'animate-in', row: true })}`;
}
