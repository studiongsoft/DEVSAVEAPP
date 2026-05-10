/* ============================================
   SCREEN – No network connection
   ============================================ */

function renderNoConnection() {
  return `
  ${headerHTML(false)}
  <div class="screen-content no-connection-screen">
    ${renderStatusHero({
      variant: 'no-connection-icon',
      icon: '',
      title: 'No connection',
      subtitle: 'Check your internet and try again. Save needs a connection to search stores and sync your reservations.',
    })}

    <div class="location-benefits-wrap animate-in animate-in-delay-1">
      <div class="location-benefits-card">
        ${['Turn on Wi‑Fi or mobile data', 'Move to an area with better signal', 'If you are online, tap Try again'].map(b => `
          <div class="location-benefit-row">
            <div class="location-benefit-icon">
              ${renderIcon('check', 'app-icon location-benefit-check-icon')}
            </div>
            <span class="location-benefit-text">${b}</span>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="gap-spacer"></div>
  </div>

  ${renderBottomBar([
    {
      id: 'retry-connection-btn',
      className: 'btn btn-primary',
      attrs: { 'data-action': 'retry-connection' },
      ariaLabel: 'Try again',
      label: 'Try again',
    },
    {
      id: 'go-cart-offline-btn',
      className: 'btn btn-secondary button button--secondary button--lg button--block',
      attrs: { 'data-action': 'go-to-cart-offline' },
      ariaLabel: 'Open cart',
      label: 'View cart',
    },
  ], { animate: 'animate-in' })}`;
}
