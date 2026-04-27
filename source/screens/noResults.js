/* ============================================
   SCREEN – No Results
   ============================================ */

function renderNoResults() {
  return `
  ${headerHTML(true)}
  <div class="screen-content">
    <div class="empty-state animate-in">
      <div class="empty-state-icon">🔍</div>
      <h1 class="empty-state-title">No matching items found nearby</h1>
      <p class="empty-state-subtitle">We couldn't find "${state.searchQuery || 'your search'}" within ${state.radiusKm} km. Try expanding your search or adjusting your filters.</p>
      <div class="empty-state-actions">
        <button class="btn btn-primary" id="expand-radius-btn" onclick="expandRadius()" aria-label="Expand search radius">
          Expand search radius
        </button>
        <button class="btn btn-secondary" id="see-similar-empty-btn" onclick="navigate('results')" aria-label="See similar items">
          See similar items
        </button>
        <button class="btn btn-ghost btn-sm" id="change-filters-btn" onclick="navigate('search')" aria-label="Change filters">
          Change filters
        </button>
      </div>
    </div>
  </div>`;
}
