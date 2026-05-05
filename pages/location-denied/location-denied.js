/* ============================================
   SCREEN – Location Denied
   ============================================ */

function renderLocationDenied() {
  return `
  ${headerHTML(false)}
  <div class="screen-content location-denied-screen">
    ${renderStatusHero({
      variant: 'status-icon-neutral',
      icon: statusIcons.locationDenied,
      title: 'Location access needed',
      subtitle: 'To find items near you, Save needs access to your location. Your location is only used to show relevant nearby stores.',
    })}

    <div class="location-benefits-wrap animate-in animate-in-delay-1">
      <div class="location-benefits-card">
        ${['Find items within walking distance', 'See accurate store distances', 'Get directions to your chosen store'].map(b => `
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
      id: 'enable-location-btn',
      className: 'btn btn-primary',
      attrs: { 'data-action': 'enable-location' },
      ariaLabel: 'Enable location',
      label: 'Enable location',
    },
    {
      id: 'search-by-city-btn',
      className: 'btn btn-secondary button button--secondary button--lg button--block',
      attrs: { 'data-action': 'navigate', 'data-screen': 'search' },
      ariaLabel: 'Search by city instead',
      label: 'Search by city instead',
    },
  ], { animate: 'animate-in' })}`;
}
