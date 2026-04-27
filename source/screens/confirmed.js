/* ============================================
   SCREEN – Confirmed
   ============================================ */

function renderConfirmed() {
  const store = state.selectedStore;
  const p = state.selectedProduct;
  const expiryTime = state.reservationExpiry || getExpiryTime();

  return `
  ${headerHTML(false)}
  <div class="screen-content">
    <div class="status-hero animate-in">
      <div class="status-icon-wrap confirmed">
        <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#16A34A" stroke-width="2.2">
          <path stroke-linecap="round" stroke-linejoin="round"
                stroke-dasharray="50" stroke-dashoffset="0"
                style="animation: checkmark 0.5s 0.3s ease both;"
                d="m4.5 12.75 6 6 9-13.5"/>
        </svg>
      </div>
      <h1 class="status-title">Reservation confirmed</h1>
      <p class="status-subtitle">Your item is being held at the store.</p>
      <div class="status-highlight">Held for you until ${expiryTime}</div>
    </div>

    <!-- Countdown -->
    <div class="countdown-wrap animate-in animate-in-delay-1" id="countdown-wrap">
      <svg class="countdown-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
        <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
      </svg>
      <div>
        <div class="countdown-text" id="countdown-display" aria-live="polite">59:00 remaining</div>
        <div class="countdown-label">Reservation expires at ${expiryTime}</div>
      </div>
    </div>

    <!-- Reservation Details -->
    <div class="reservation-card animate-in animate-in-delay-2" style="margin-top:16px;">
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
      <div style="font-size:13px;color:var(--ink-500);">${store?.address || ''}</div>
      <div class="divider"></div>
      <div class="reservation-card-row">
        <div class="reservation-field">
          <div class="reservation-field-label">Item</div>
          <div class="reservation-field-value">${p?.name || '—'}</div>
        </div>
        <div class="reservation-field" style="text-align:right;">
          <div class="reservation-field-label">Size</div>
          <div class="reservation-field-value">${state.selectedSize || '—'}</div>
        </div>
      </div>
    </div>

    <div class="gap-spacer"></div>
  </div>

  <div class="bottom-bar animate-in">
    <button class="btn btn-primary" id="navigate-store-btn" onclick="navigate('pickup')" aria-label="View pickup details">
      ${icons.navigate}
      Navigate to store
    </button>
    <button class="btn btn-secondary btn-sm" id="pickup-code-btn" onclick="navigate('pickup')" aria-label="View pickup code">
      View pickup details
    </button>
  </div>`;
}
