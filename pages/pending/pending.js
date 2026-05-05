/* ============================================
   SCREEN – Pending
   ============================================ */

function renderPending() {
  const store = state.selectedStore;

  return renderSaveStatusPage({
    variant: 'pending',
    title: 'Request Sent!',
    subtitle: `Waiting for ${store?.name || 'the store'} to approve your hold`,
    noticeTimer: '2–5 minutes',
    noticeLabel: 'Typical response time',
    ctaLabel: 'Simulate: Store confirms',
    ctaAction: 'confirm-reservation',
    ctaAriaLabel: 'Simulate store confirmation',
  });
}
