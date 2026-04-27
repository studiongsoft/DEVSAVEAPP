/* ============================================
   SCREEN – Pending
   ============================================ */

function renderPending() {
  const store = state.selectedStore;
  const p = state.selectedProduct;

  return `
  ${headerHTML(false)}
  <div class="screen-content">
    <div class="status-hero animate-in">
      <div class="status-icon-wrap pending pulsing-ring">
        <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" stroke-width="1.8">
          <circle cx="12" cy="12" r="10"/>
          <path d="M12 6v6l4 2"/>
        </svg>
      </div>
      <h1 class="status-title">Reservation request sent</h1>
      <p class="status-subtitle">We've sent your request to <strong>${store?.name || 'the store'}</strong>. We'll update you as soon as the store responds.</p>
    </div>

    <div class="reservation-card animate-in animate-in-delay-1">
      <div class="reservation-card-row">
        <div class="reservation-field">
          <div class="reservation-field-label">Product</div>
          <div class="reservation-field-value">${p?.name || '—'}</div>
        </div>
        <div class="reservation-field" style="text-align:right;">
          <div class="reservation-field-label">Size</div>
          <div class="reservation-field-value">${state.selectedSize || '—'}</div>
        </div>
      </div>
      <div class="divider"></div>
      <div class="reservation-card-row">
        <div class="reservation-field">
          <div class="reservation-field-label">Store</div>
          <div class="reservation-field-value">${store?.name || '—'}</div>
        </div>
        <div class="reservation-field" style="text-align:right;">
          <div class="reservation-field-label">Distance</div>
          <div class="reservation-field-value">${store?.distance || '—'}</div>
        </div>
      </div>
      <div class="divider"></div>
      <div style="text-align:center;">
        <span class="badge badge-pending">Pending confirmation</span>
      </div>
    </div>

    <p style="text-align:center;font-size:13px;color:var(--ink-300);padding:20px;" class="animate-in animate-in-delay-2">
      Typical response time: 2–5 minutes
    </p>

    <div class="gap-spacer"></div>
  </div>

  <div class="bottom-bar animate-in animate-in-delay-3">
    <button class="btn btn-primary" id="view-status-btn" onclick="confirmReservation()" aria-label="Simulate store confirmation">
      ${icons.check}
      Simulate: Store confirms
    </button>
    <button class="btn btn-ghost btn-sm" id="continue-browse-btn" onclick="navigate('results')" aria-label="Continue browsing">
      Continue browsing
    </button>
  </div>`;
}
