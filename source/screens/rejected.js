/* ============================================
   SCREEN – Rejected
   ============================================ */

function renderRejected() {
  const store = state.selectedStore;
  return `
  ${headerHTML(false)}
  <div class="screen-content">
    <div class="status-hero animate-in">
      <div class="status-icon-wrap rejected">
        <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#DC2626" stroke-width="1.8">
          <circle cx="12" cy="12" r="10"/>
          <path d="m15 9-6 6M9 9l6 6"/>
        </svg>
      </div>
      <h1 class="status-title">Reservation not confirmed</h1>
      <p class="status-subtitle">
        We couldn't reserve this item at <strong>${store?.name || 'the store'}</strong>. It may no longer be available in your selected size.
      </p>
    </div>

    <div style="padding:0 20px;display:flex;flex-direction:column;gap:12px;" class="animate-in animate-in-delay-1">
      <p style="font-weight:700;font-size:16px;color:var(--ink-900);">Try another option</p>
      ${STORE_LIST.filter(s => s.id !== (state.selectedStore?.id)).slice(0, 2).map(store => renderStoreCard(store)).join('')}
    </div>

    <div class="gap-spacer"></div>
  </div>

  <div class="bottom-bar animate-in">
    <div class="bottom-bar-row">
      <button class="btn btn-primary" id="try-store-btn" onclick="navigate('chooseStore')" aria-label="Try another nearby store">
        Try another store
      </button>
      <button class="btn btn-secondary" id="see-similar-btn" onclick="navigate('results')" aria-label="See similar items">
        See similar
      </button>
    </div>
  </div>`;
}
