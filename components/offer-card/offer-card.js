/* ============================================
   COMPONENT – Offer Card
   ============================================ */

function renderOfferCard(offer) {
  const discountLabel = offer.discountLabel || offer.discountType || 'OFF';
  return `
  <div class="offer-card${offer.status === 'used' ? ' offer-card--used' : ''}"
       id="offer-${offer.id}"
       role="listitem"
       data-action="open-offer"
       data-offer-id="${offer.id}"
       aria-label="${offer.discount} discount at ${offer.store}">
    <div class="offer-card__discount">
      <div class="offer-card__discount-value">${offer.discount}</div>
      <div class="offer-card__discount-label">${discountLabel}</div>
    </div>
    <div class="offer-card__info">
      <div class="offer-card__store">${offer.store}</div>
      <div class="offer-card__expires">Expires: ${offer.validUntil}</div>
    </div>
    <div class="offer-card__meta">
      <div class="offer-card__brand">${offer.brand}</div>
      <span class="badge ${offer.status === 'new' ? 'badge--success' : 'badge--neutral'}">${offer.status === 'new' ? 'New' : 'Used'}</span>
    </div>
  </div>`;
}
