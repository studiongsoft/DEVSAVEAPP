/* ============================================
   SCREEN – Rejected
   ============================================ */

function renderRejected() {
  const store = state.selectedStore;
  return renderSaveStatusPage({
    variant: 'rejected',
    trackerStep: 0,
    showTracker: false,
    topIconSrc: 'assets/icons/vuesax/linear/Property 1=Error.svg',
    title: 'Not Confirmed',
    subtitle: `${store?.name || 'The store'} couldn’t hold this item in your selected size`,
    noticeTimer: 'Try another option',
    noticeLabel: 'Nearby stores may still have it available',
    ctaLabel: 'Try another store',
    ctaAction: 'navigate',
    ctaScreen: 'chooseStore',
    ctaAriaLabel: 'Try another nearby store',
  });
}
