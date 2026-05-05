/* ============================================
   SCREEN – Expired
   ============================================ */

function renderExpired() {
  return renderSaveStatusPage({
    variant: 'expired',
    trackerStep: 3,
    showTracker: false,
    topIconSrc: 'assets/icons/vuesax/linear/Property 1=Time out.svg',
    title: 'Hold Expired',
    subtitle: 'The pickup window for this item has ended',
    noticeTimer: 'Time is up',
    noticeLabel: `Reservation at ${state.selectedStore?.name || 'the store'} expired`,
    ctaLabel: 'Search again',
    ctaAction: 'reset-and-search',
  });
}
