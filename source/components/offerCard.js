/* ============================================
   COMPONENT – Offer Card
   ============================================ */

function renderOfferCard(offer) {
  return `
  <div class="offer-card${offer.status === 'used' ? ' used' : ''}"
       id="offer-${offer.id}"
       role="listitem"
       onclick="openOffer('${offer.id}')"
       aria-label="${offer.discount} discount at ${offer.store}">
    <div class="offer-discount">
      <div class="offer-discount-value">${offer.discount}</div>
      <div class="offer-discount-label">${offer.discountType}</div>
    </div>
    <div class="offer-info">
      <div class="offer-store">${offer.store}</div>
      <div class="offer-expires">Expires: ${offer.validUntil}</div>
    </div>
    <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;">
      <div class="offer-logo">${offer.brand}</div>
      <span class="badge ${offer.status === 'new' ? 'badge-exact' : 'badge-similar'}">${offer.status === 'new' ? 'New' : 'Used'}</span>
    </div>
  </div>`;
}
