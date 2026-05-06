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

function renderProductSpecialOffersPanel(product, offer) {
  if (!offer) return '';

  const brand = escapeHtml(offer.brand || product.brand);
  const imageSrc = offer.imageSrc || product.offerImageSrc || 'assets/images/dress_4_product.png';
  const location = offer.store || `${product.brand} | Nearby store`;
  const discountText = `${escapeHtml(offer.discount)} ${escapeHtml(offer.discountLabel || offer.discountType || 'OFF')}`;

  return `
  <section class="product-special-offer" aria-label="Special offer for ${brand}">
    <div class="product-special-offer__image-wrap" aria-hidden="true">
      <img class="product-special-offer__image" src="${imageSrc}" alt="">
    </div>
    <img class="product-special-offer__heart" src="assets/icons/vuesax/linear/mini heart.svg" alt="" aria-hidden="true" width="162" height="201">
    <div class="product-special-offer__content">
      <p class="product-special-offer__brand">${brand}</p>
      <h2 class="product-special-offer__title">
        <span>Special</span>
        <em>Offers</em>
      </h2>
      <div class="product-special-offer__divider" aria-hidden="true"></div>
      <p class="product-special-offer__discount">${discountText}</p>
      <p class="product-special-offer__copy">Available for pickup visitors @${escapeHtml(location)}</p>
      <p class="product-special-offer__expiry">Expires: ${escapeHtml(offer.validUntil)}</p>
    </div>
  </section>`;
}
