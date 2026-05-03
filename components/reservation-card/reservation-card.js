/* ============================================
   COMPONENT – Reservation Card
   ============================================ */

function renderReservationField(field, align = '') {
  return `
  <div class="reservation-field ${align}">
    <div class="reservation-field-label">${field.label}</div>
    <div class="reservation-field-value">${field.value}</div>
  </div>`;
}

function renderReservationRow(left, right = null) {
  return `
  <div class="reservation-card-row">
    ${renderReservationField(left)}
    ${right ? renderReservationField(right, 'right-align') : ''}
  </div>`;
}

function renderReservationCard({ rows = [], address = '', footer = '', className = '' }) {
  const sections = [];

  rows.forEach(row => sections.push(renderReservationRow(row[0], row[1])));
  if (address) sections.push(`<div class="reservation-address">${address}</div>`);
  if (footer) sections.push(`<div class="center-align">${footer}</div>`);

  return `
  <div class="reservation-card ${className}">
    ${sections.map((section, index) => `${index ? '<div class="divider"></div>' : ''}${section}`).join('')}
  </div>`;
}

function renderInfoCard({ items = [], className = '' }) {
  return `
  <div class="reservation-card ${className}">
    ${items.map((item, index) => `
      ${index ? '<div class="thin-divider"></div>' : ''}
      <div class="info-row ${index ? 'info-row-bottom' : 'info-row-top'}">
        <div class="info-row-icon ${item.iconClass || ''}">
          ${item.icon}
        </div>
        <div class="info-row-content">
          <div class="info-row-label">${item.label}</div>
          <div class="info-row-value">${item.value}</div>
          ${item.meta ? `<div class="muted-address">${item.meta}</div>` : ''}
        </div>
      </div>
    `).join('')}
  </div>`;
}
