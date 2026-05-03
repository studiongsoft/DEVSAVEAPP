/* ============================================
   COMPONENT – Status Hero
   ============================================ */

function renderStatusHero({ variant, icon, title, subtitle, highlight = '', animate = 'animate-in', extraIconClass = '' }) {
  return `
  <div class="status-hero ${animate}">
    <div class="status-icon-wrap ${variant || ''} ${extraIconClass}">
      ${icon}
    </div>
    <h1 class="status-title">${title}</h1>
    <p class="status-subtitle">${subtitle}</p>
    ${highlight ? `<div class="status-highlight">${highlight}</div>` : ''}
  </div>`;
}

const statusIcons = {
  pending: icons.pending,
  confirmed: icons.confirmed,
  expired: icons.expired,
  rejected: icons.rejected,
  locationDenied: icons.locationDenied,
};
