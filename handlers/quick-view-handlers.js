/* ============================================
   HANDLERS – Product quick view (bottom sheet on Results)
   ============================================ */

function renderQuickViewDrawer() {
  const productId = state.quickViewProductId;
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) return '';

  const sel = ensureFeedSelection(p);
  const offer = getPrimaryProductOffer(p);
  const imageSrc = p.imageSrc || (p.id === 'p1' ? 'assets/images/black_dress.png' : '');
  const brandSafe = escapeHtml(p.brand);
  const nameSafe = escapeHtml(p.name);

  const mediaBlock = imageSrc
    ? `<img src="${imageSrc}" alt="${nameSafe}" class="quick-view__hero-img" data-fallback-img-type="${p.imgType}">`
    : `<div class="quick-view__hero-placeholder ${getProductBgClass(p.imgType)}"><span class="placeholder-emoji">${getProductEmoji(p.imgType)}</span></div>`;

  const sizesHtml = (p.sizes || []).map(s => `
    <button type="button" class="quick-view__size${sel.size === s ? ' quick-view__size--selected' : ''}"
      data-action="select-feed-size" data-product-id="${p.id}" data-size="${s}"
      aria-label="Size ${escapeHtml(s)}"
      aria-pressed="${sel.size === s}">${escapeHtml(s)}</button>
  `).join('');

  const colorsHtml = (p.colors || []).map(c => {
    const sw = getColorSwatchClass(c);
    return `
    <button type="button" class="quick-view__swatch ${sw}${sel.color === c ? ' quick-view__swatch--selected' : ''}"
      data-action="select-feed-color" data-product-id="${p.id}" data-color="${c}"
      aria-label="Select color"
      aria-pressed="${sel.color === c}"></button>`;
  }).join('');

  const offerLine = offer
    ? `<p class="quick-view__offer"><strong>${escapeHtml(offer.discount)}</strong> ${escapeHtml(offer.discountType)}</p>`
    : '';

  const addCartBtn = `<button type="button" class="btn btn-secondary button button--block quick-view__btn quick-view__btn--with-add" data-action="add-to-cart-from-quick-view">${renderIcon('add', 'app-icon quick-view__add-glyph')}Add to cart</button>`;

  const saveDisabled = !sel.size;
  const saveBtn = `<button type="button" class="btn btn-primary button button--primary button--block quick-view__btn quick-view__btn--save${saveDisabled ? ' disabled' : ''}"
        data-action="${saveDisabled ? 'show-size-required' : 'quick-view-save'}"
        aria-label="SAVE — reserve this item"
        ${saveDisabled ? 'aria-disabled="true"' : ''}>SAVE</button>`;

  return `
  <div class="quick-view-overlay" id="quick-view-overlay" data-action="close-quick-view-overlay">
    <div class="quick-view-drawer" role="dialog" aria-modal="true" aria-label="Quick view: ${nameSafe}">
      <div class="quick-view-handle"></div>
      <div class="quick-view-header">
        <button type="button" class="icon-btn quick-view-close" data-action="close-quick-view" aria-label="Close">${icons.xmark}</button>
      </div>
      <div class="quick-view-body">
        <div class="quick-view-gallery">
          ${mediaBlock}
          <button type="button" class="quick-view-to-product" data-action="open-product-from-quick-view">
            Full product details ${icons.navigate}
          </button>
        </div>
        <div class="quick-view-detail">
          <p class="quick-view-brand">${brandSafe}</p>
          <h2 class="quick-view-title">${nameSafe}</h2>
          <p class="quick-view-price">$${p.price}</p>
          ${offerLine}
          <p class="quick-view-label">Color</p>
          <div class="quick-view-swatches" role="group" aria-label="Colors">${colorsHtml}</div>
          <p class="quick-view-label">Size</p>
          <div class="quick-view-sizes" role="group" aria-label="Sizes">${sizesHtml}</div>
          <p class="quick-view-hint">Size conversion and full description are on the product page.</p>
          <div class="quick-view-actions">
            ${addCartBtn}
            ${saveBtn}
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

function refreshQuickViewIfOpen() {
  if (!state.quickViewProductId) return;
  const el = document.getElementById('quick-view-overlay');
  if (!el) return;
  el.outerHTML = renderQuickViewDrawer();
  const next = document.getElementById('quick-view-overlay');
  if (next) next.classList.add('open');
}

function openQuickView(productId) {
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) return;
  closeLocationPicker();
  closeUserMenu();
  closeCart();
  if (typeof dismissProductDetailsOverlaySync === 'function') dismissProductDetailsOverlaySync();
  const existing = document.getElementById('quick-view-overlay');
  if (existing) existing.remove();
  state.quickViewProductId = productId;
  ensureFeedSelection(p);
  phoneFrame.insertAdjacentHTML('beforeend', renderQuickViewDrawer());
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      const ov = document.getElementById('quick-view-overlay');
      if (ov) ov.classList.add('open');
    });
  });
}

function closeQuickView() {
  state.quickViewProductId = null;
  const el = document.getElementById('quick-view-overlay');
  if (!el) return;
  el.classList.remove('open');
  setTimeout(() => {
    if (el.parentNode) el.remove();
  }, 200);
}

/** Instant close (e.g. before navigation) */
function dismissQuickViewSync() {
  state.quickViewProductId = null;
  const el = document.getElementById('quick-view-overlay');
  if (el) el.remove();
}

function openProductFromQuickView() {
  const id = state.quickViewProductId;
  if (!id) return;
  dismissQuickViewSync();
  openProduct(id);
}

function addToCartFromQuickView() {
  const id = state.quickViewProductId;
  if (!id) return;
  addProductToCartFromFeed(id);
}

function quickViewStartSave() {
  const pid = state.quickViewProductId;
  if (!pid) return;
  const p = PRODUCTS.find(x => x.id === pid);
  if (!p) return;

  const sel = ensureFeedSelection(p);
  if (!sel.size) {
    showToast('Select a size');
    return;
  }

  const colorVal = sel.color || p.colors[0] || '';
  const lineId = findOrCreateCartLineForVariant(p.id, sel.size, colorVal);
  state.activeCartLineId = lineId;
  state.selectedProduct = p;
  state.selectedSize = sel.size;
  state.selectedColor = colorVal;
  state.selectedStore = null;
  refreshCartDrawerIfOpen();
  dismissQuickViewSync();
  renderCurrentScreen();
  startReservationFlow(p.storeCount === 1 ? 'singleStore' : 'chooseStore');
}
