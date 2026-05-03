/* ============================================
   COMPONENT – Product Card (Results feed: inline size, color, cart on card)
   ============================================ */

const FEED_SWATCHES_MAX_INLINE = 4;

/** Match score 0–100 for overlay pill; uses product.matchPercent or falls back from matchType. */
function getProductMatchPercent(product) {
  const raw = Number(product?.matchPercent);
  if (Number.isFinite(raw)) return Math.min(100, Math.max(0, Math.round(raw)));
  if (product?.matchType === 'exact') return 96;
  if (product?.matchType === 'similar') return 78;
  return 85;
}

function getFeedCompareAtPrice(product, offer) {
  if (!offer || !product) return null;
  const m = String(offer.discount || '').match(/(\d+(?:\.\d+)?)/);
  if (!m) return null;
  const pct = Number(m[1]);
  if (!Number.isFinite(pct) || pct <= 0 || pct >= 100) return null;
  const p = Number(product.price);
  if (!Number.isFinite(p)) return null;
  return Math.round((p / (1 - pct / 100)) * 100) / 100;
}

function renderFeedColorSwatches(product, sel) {
  const colors = product.colors || [];
  if (!colors.length) return '';

  const expanded = !!(state.feedSwatchesExpanded && state.feedSwatchesExpanded[product.id]);
  const overflow = colors.length > FEED_SWATCHES_MAX_INLINE;
  const visible = !overflow || expanded ? colors : colors.slice(0, FEED_SWATCHES_MAX_INLINE - 1);

  const swatchButtons = visible.map(c => {
    const active = sel.color === c;
    const hex = typeof c === 'string' && /^#[0-9A-Fa-f]{3,8}$/.test(c.trim());
    const bg = hex ? c.trim() : 'transparent';
    return `<button type="button"
      class="product-card__feed-swatch${active ? ' product-card__feed-swatch--selected' : ''}${hex ? '' : ' product-card__feed-swatch--named'}"
      style="background-color:${hex ? escapeHtml(bg) : 'transparent'}"
      data-action="select-feed-color"
      data-product-id="${product.id}"
      data-color="${escapeHtml(c)}"
      aria-pressed="${active}"
      aria-label="Color ${escapeHtml(c)}"></button>`;
  }).join('');

  const moreBtn =
    overflow && !expanded
      ? `<button type="button"
          class="product-card__feed-swatch product-card__feed-swatch--more"
          data-action="toggle-feed-swatches"
          data-product-id="${product.id}"
          aria-label="More colors for ${escapeHtml(product.name)}">+</button>`
      : overflow && expanded
        ? `<button type="button"
            class="product-card__feed-swatch product-card__feed-swatch--more"
            data-action="toggle-feed-swatches"
            data-product-id="${product.id}"
            aria-label="Show fewer colors">−</button>`
        : '';

  return `<div class="product-card__feed-swatches" role="group" aria-label="Colors">
    ${swatchButtons}${moreBtn}
  </div>`;
}

function renderProductCard(product) {
  const imageSrc = product.imageSrc || (product.id === 'p1' ? 'assets/images/black_dress.png' : '');
  const offer = getPrimaryProductOffer(product);
  const brandSafe = escapeHtml(product.brand);
  const nameSafe = escapeHtml(product.name);
  const sel = ensureFeedSelection(product);
  let compareAt = offer ? getFeedCompareAtPrice(product, offer) : null;
  if (compareAt != null && compareAt <= Number(product.price)) compareAt = null;

  const mediaInner = imageSrc
    ? `<img
            src="${imageSrc}"
            alt="${nameSafe}"
            class="product-card__img"
            data-fallback-img-type="${product.imgType}"
          >`
    : `<div class="product-card-img-placeholder ${getProductBgClass(product.imgType)}">
             <span class="placeholder-emoji">${getProductEmoji(product.imgType)}</span>
           </div>`;

  const matchPct = getProductMatchPercent(product);
  const matchPctHTML = `<span class="product-card__feed-match-pct${product.matchType === 'similar' ? ' product-card__feed-match-pct--similar' : ''}" aria-label="Visual match ${matchPct} percent">${matchPct}%</span>`;

  const offerLine = offer
    ? `<p class="product-card__feed-offer"><strong>${escapeHtml(offer.discount)}</strong> ${escapeHtml(offer.discountType)}</p>`
    : '';

  const brandInitial = product.brand ? escapeHtml(product.brand.charAt(0).toUpperCase()) : '?';

  const sizes = product.sizes || [];
  const sizeRailHTML = sizes.length
    ? `
      <div class="product-card__size-rail" aria-label="Add to cart: pick size, then +">
        <button type="button" class="product-card__rail-add"
          data-action="add-to-cart-from-feed"
          data-product-id="${product.id}"
          aria-label="Add to cart: ${nameSafe}">+</button>
        <button type="button" class="product-card__rail-scroll product-card__rail-scroll--up"
          data-action="feed-size-rail-scroll"
          data-product-id="${product.id}"
          data-scroll-dir="-1"
          aria-label="Scroll sizes up">▲</button>
        <div class="product-card__rail-sizes" id="feed-size-rail-${product.id}">
          ${sizes.map(size => {
            const active = sel.size === size;
            return `<button type="button"
              class="product-card__rail-size${active ? ' product-card__rail-size--selected' : ''}"
              data-action="select-feed-size"
              data-product-id="${product.id}"
              data-size="${escapeHtml(size)}"
              aria-pressed="${active}">${escapeHtml(size)}</button>`;
          }).join('')}
        </div>
        <button type="button" class="product-card__rail-scroll product-card__rail-scroll--down"
          data-action="feed-size-rail-scroll"
          data-product-id="${product.id}"
          data-scroll-dir="1"
          aria-label="Scroll sizes down">▼</button>
      </div>`
    : '';

  const swatchesHTML = renderFeedColorSwatches(product, sel);

  const priceRowHTML = `
    <div class="product-card__feed-price-row">
      ${compareAt != null ? `<span class="product-card__feed-price-was" aria-hidden="false">$${compareAt}</span>` : '<span></span>'}
      <span class="product-card__feed-price-now">$${product.price}</span>
    </div>`;

  const saveButtonHTML = `
    <button type="button" class="btn btn-primary product-card__feed-save"
      data-action="feed-start-save"
      data-product-id="${product.id}"
      aria-label="SAVE ${nameSafe} at a store">SAVE</button>`;

  const overlayHTML = `
    <div class="product-card__feed-overlay">
      <div class="product-card__feed-overlay-top">
        <div class="product-card__feed-overlay-brand">
          <span class="product-card__feed-avatar product-card__feed-avatar--on-image" aria-hidden="true">${brandInitial}</span>
          <span class="product-card__feed-brand-name">${brandSafe}</span>
        </div>
        ${matchPctHTML}
      </div>
    </div>`;

  return `
  <article class="product-card product-card--feed" id="product-card-${product.id}" role="listitem">
    <div class="product-card__feed-media-wrap">
      <div class="product-card__media product-card__media--feed">
        ${mediaInner}
        ${overlayHTML}
        <button type="button" class="product-card__media-hit"
                data-action="open-product"
                data-product-id="${product.id}"
                aria-label="View full details: ${nameSafe}"></button>
        <div class="product-card__media-chrome">
          ${sizeRailHTML}
        </div>
      </div>
    </div>
    <div class="product-card__feed-footer">
      <h3 class="product-card__feed-title">${nameSafe}</h3>
      ${swatchesHTML}
      ${priceRowHTML}
      ${offerLine}
      ${saveButtonHTML}
      <p class="product-card__feed-stores">
        ${icons.store}
        <span>${product.storeCount} stores · ${escapeHtml(product.nearestDist)}</span>
      </p>
    </div>
  </article>`;
}
