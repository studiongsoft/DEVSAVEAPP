/* ============================================
   SCREEN – Pickup Details
   ============================================ */

function renderPickup() {
  const store = state.selectedStore;
  const product = state.selectedProduct;
  const storeOffers = getProductOffers(product, store);
  const code = state.pickupCode || 'R-4872';
  const expiryTime = state.reservationExpiry || getExpiryTime();

  return `
  ${headerHTML(true)}
  <div class="screen-content">
    <!-- Status header -->
    <div style="padding:20px 20px 0;display:flex;align-items:center;justify-content:space-between;">
      <h1 class="section-title">Pickup details</h1>
      <span class="badge badge-confirmed">✓ Confirmed</span>
    </div>

    <!-- Store info -->
    <div class="reservation-card" style="margin:16px 20px 0;gap:0;">
      <div class="info-row" style="padding:0 0 16px;">
        <div class="info-row-icon" style="background:var(--success-light);color:var(--success);">
          ${icons.store}
        </div>
        <div class="info-row-content">
          <div class="info-row-label">Store</div>
          <div class="info-row-value">${store?.name || 'Azrieli Mall'}</div>
          <div style="font-size:13px;color:var(--ink-400);margin-top:2px;">${store?.address || '1 Azrieli Center, Tel Aviv'}</div>
        </div>
      </div>
      <div style="height:1px;background:var(--ink-100);"></div>
      <div class="info-row" style="padding:16px 0 0;">
        <div class="info-row-icon" style="background:var(--warning-light);color:var(--warning);">
          ${icons.clock}
        </div>
        <div class="info-row-content">
          <div class="info-row-label">Reserved until</div>
          <div class="info-row-value">${expiryTime} today</div>
        </div>
      </div>
    </div>

    <!-- Pickup Code -->
    <div class="pickup-code-block animate-in" style="margin-top:20px;" id="pickup-code-block">
      <p class="pickup-code-label">Your pickup code</p>
      <div class="pickup-code-value" id="pickup-code-display" aria-label="Pickup code: ${code}">
        ${code}
      </div>
      <div class="barcode-mock" aria-hidden="true" id="barcode-display">
        ${generateBarcodeBars()}
      </div>
      <p class="pickup-code-hint">Show this code to a store associate to collect your item</p>
      <button class="btn btn-secondary btn-sm" style="width:auto;padding:8px 20px;" onclick="copyCode('${code}')" id="copy-code-btn" aria-label="Copy pickup code">
        ${icons.copy} Copy code
      </button>
    </div>

    ${storeOffers.length ? `
    <!-- Offers -->
    <div style="padding:20px 20px 8px;border-top:1px solid var(--ink-100);margin-top:20px;">
      <p style="font-size:16px;font-weight:700;color:var(--ink-900);margin-bottom:4px;">Special offers in this store</p>
      <p style="font-size:13px;color:var(--ink-400);">Available for ${product?.brand || 'this brand'} pickup visitors</p>
    </div>
    <div style="padding:0 20px;display:flex;flex-direction:column;gap:10px;" role="list" aria-label="Store offers">
      ${storeOffers.map(o => renderOfferCard(o)).join('')}
    </div>
    ` : ''}

    <div class="gap-spacer"></div>
  </div>

  <div class="bottom-bar">
    <button class="btn btn-primary" id="navigate-btn-pickup" onclick="showToast('Opening maps navigation…')" aria-label="Navigate to store">
      ${icons.navigate}
      Navigate to store
    </button>
  </div>`;
}
