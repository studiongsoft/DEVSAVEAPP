/* ============================================
   SCREEN – Confirmed
   ============================================ */

function renderConfirmed() {
  const expiryTime = state.reservationExpiry || getExpiryTime();

  return renderSaveStatusPage({
    variant: 'confirmed',
    title: 'It’s Confirmed!',
    subtitle: 'Your order is waiting for you',
    noticeTimer: '59:00 remaining',
    noticeLabel: `Held for you until ${expiryTime}`,
    ctaLabel: 'Continue browsing',
    ctaAction: 'navigate',
    ctaScreen: 'results',
  });
}
