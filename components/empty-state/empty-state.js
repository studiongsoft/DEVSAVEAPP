/* ============================================
   COMPONENT – Empty State
   ============================================ */

function renderEmptyState({ icon, title, subtitle, actions = [], className = '' }) {
  return `
  <div class="empty-state animate-in ${className}">
    <div class="empty-state-icon">${icon}</div>
    <h1 class="empty-state-title">${title}</h1>
    <p class="empty-state-subtitle">${subtitle}</p>
    ${actions.length ? `
    <div class="empty-state-actions">
      ${actions.map(renderActionButton).join('')}
    </div>
    ` : ''}
  </div>`;
}
