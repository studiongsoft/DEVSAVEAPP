/* ============================================
   SCREEN – Expired
   ============================================ */

function renderExpired() {
  return `
  ${headerHTML(false)}
  <div class="screen-content">
    <div class="status-hero animate-in">
      <div class="status-icon-wrap expired">
        <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#71717A" stroke-width="1.8">
          <circle cx="12" cy="12" r="10"/>
          <path d="M12 6v6l4 2"/>
        </svg>
      </div>
      <h1 class="status-title">Reservation expired</h1>
      <p class="status-subtitle">Your reservation at <strong>${state.selectedStore?.name || 'the store'}</strong> has expired. The item may still be available — check nearby stores.</p>
    </div>

    <div class="reservation-card animate-in animate-in-delay-1">
      <div class="reservation-card-row">
        <div class="reservation-field">
          <div class="reservation-field-label">Item</div>
          <div class="reservation-field-value">${state.selectedProduct?.name || '—'}</div>
        </div>
        <div class="reservation-field" style="text-align:right;">
          <div class="reservation-field-label">Status</div>
          <div class="reservation-field-value"><span class="badge badge-expired">Expired</span></div>
        </div>
      </div>
    </div>

    <div class="gap-spacer"></div>
  </div>

  <div class="bottom-bar animate-in">
    <button class="btn btn-primary" id="search-again-btn" onclick="resetAndSearch()" aria-label="Search again">
      ${icons.search}
      Search again
    </button>
    <button class="btn btn-ghost btn-sm" id="check-alternatives-btn" onclick="navigate('results')" aria-label="Check nearby alternatives">
      Check nearby alternatives
    </button>
  </div>`;
}
