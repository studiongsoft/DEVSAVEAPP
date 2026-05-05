/* ============================================
   HANDLERS – Shopping cart (shared cart, header drawer)
   ============================================ */

function getLineQty(line) {
  if (!line) return 1;
  const q = Number(line.quantity);
  if (Number.isFinite(q) && q >= 1) return Math.min(99, Math.floor(q));
  return 1;
}

function getCartTotalQuantity() {
  return (state.cart || []).reduce((sum, line) => sum + getLineQty(line), 0);
}

/** Total unit count (used for cart badge and copy). */
function getCartItemCount() {
  return getCartTotalQuantity();
}

function getCartSubtotal() {
  return (state.cart || []).reduce((sum, line) => {
    const p = PRODUCTS.find(pr => pr.id === line.productId);
    if (!p) return sum;
    return sum + (Number(p.price) || 0) * getLineQty(line);
  }, 0);
}

function formatCartItemsLabel(n) {
  const u = Math.max(0, Number(n) || 0);
  return `${u} item${u === 1 ? '' : 's'}`;
}

function generateCartLineId() {
  return 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

const CART_STORAGE_KEY = 'saveapp_cart_v1';

function loadCartFromStorage() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) state.cart = parsed;
  } catch (e) { /* ignore */ }
}

function persistCartToStorage() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cart || []));
  } catch (e) { /* ignore */ }
}

function patchCartLineReservation(lineId, patch) {
  const line = state.cart?.find(l => l.lineId === lineId);
  if (!line) return;
  Object.assign(line, patch);
  persistCartToStorage();
}

/**
 * Reuse an existing “not reserved” line for the same variant, or append a new line.
 * @returns {string} lineId
 */
function findOrCreateCartLineForVariant(productId, size, color) {
  if (!state.cart) state.cart = [];
  const colorNorm = color || '';
  const existing = state.cart.find(
    l => l.productId === productId
      && l.size === size
      && (l.color || '') === colorNorm
      && getNormalizedCartLineStatus(l) === 'none',
  );
  if (existing) return existing.lineId;
  const lineId = generateCartLineId();
  state.cart.push({
    lineId,
    productId,
    size,
    color: colorNorm,
    quantity: 1,
    reservationStatus: 'none',
    storeId: null,
    pickupCode: null,
    reservationExpiry: null,
  });
  persistCartToStorage();
  return lineId;
}

function getNormalizedCartLineStatus(line) {
  const s = line?.reservationStatus;
  if (!s || s === 'none') return 'none';
  if (s === 'store_selected') return 'store_selected';
  if (s === 'pending' || s === 'request_sent') return 'pending';
  if (s === 'confirmed') return 'confirmed';
  return 'none';
}

function hydrateReservationStateFromCartLine(lineId) {
  const line = state.cart?.find(l => l.lineId === lineId);
  if (!line) return false;
  const p = PRODUCTS.find(x => x.id === line.productId);
  if (!p) return false;
  state.reservationCartLineId = lineId;
  state.activeCartLineId = lineId;
  state.selectedProduct = p;
  state.selectedSize = line.size || '';
  state.selectedColor = line.color || '';
  state.selectedStore = line.storeId ? STORE_LIST.find(s => s.id === line.storeId) : null;
  state.pickupCode = line.pickupCode || null;
  state.reservationExpiry = line.reservationExpiry || null;
  const st = getNormalizedCartLineStatus(line);
  if (st === 'confirmed') state.reservationStatus = 'confirmed';
  else if (st === 'pending') state.reservationStatus = 'request_sent';
  else state.reservationStatus = 'not_started';
  return true;
}

function openCartLineReservationStatus(lineId) {
  if (!hydrateReservationStateFromCartLine(lineId)) return;
  closeCart();
  navigate('pending');
}

function openCartLinePickup(lineId) {
  if (!hydrateReservationStateFromCartLine(lineId)) return;
  closeCart();
  navigate('pickup');
}

function renderCartDrawerPromoHTML() {
  const lines = state.cart || [];
  if (!lines.length) return '';
  return `
    <p class="cart-drawer-promo__text">Eligible for free store pickup when you complete SAVE.</p>
    <div class="cart-drawer-promo__bar" aria-hidden="true"><span class="cart-drawer-promo__fill"></span></div>`;
}

function renderCartDrawerFooterInnerHTML() {
  const lines = state.cart || [];
  if (!lines.length) return '';
  const subtotal = getCartSubtotal();
  const subStr = `$${Number(subtotal).toFixed(2)}`;
  return `
    <p class="cart-drawer-footnote">Each item has its own reservation status — pick a location below, track pending, then pick up when confirmed.</p>
    <p class="cart-drawer-subtotal">Subtotal · ${subStr}</p>`;
}

function refreshCartDrawerIfOpen() {
  const el = document.getElementById('cart-drawer-overlay');
  if (!el || !el.classList.contains('open')) return;
  const body = document.getElementById('cart-drawer-body');
  const foot = document.getElementById('cart-drawer-footer');
  const promo = document.getElementById('cart-drawer-promo');
  const countEl = document.getElementById('cart-drawer-item-count');
  if (body) body.innerHTML = renderCartDrawerBodyInnerHTML();
  if (foot) foot.innerHTML = renderCartDrawerFooterInnerHTML();
  if (promo) {
    promo.innerHTML = renderCartDrawerPromoHTML();
    const hasLines = (state.cart || []).length > 0;
    promo.classList.toggle('cart-drawer-promo--empty', !hasLines);
  }
  if (countEl) countEl.textContent = formatCartItemsLabel(getCartTotalQuantity());
}

function renderCartDrawerBodyInnerHTML() {
  const lines = state.cart || [];
  if (!lines.length) {
    return `
      <p class="cart-drawer-empty">Your cart is empty.</p>
      <button type="button" class="btn btn-primary button button--block" data-action="close-cart-and-search">
        Browse products
      </button>`;
  }
  return `<div class="cart-line-list cart-line-list--drawer" role="list">${renderCartLinesHTML()}</div>`;
}

function renderCartLinesHTML() {
  const lines = state.cart || [];
  return lines.map(line => renderCartLineRowHTML(line)).join('');
}

function renderCartLineMetaLines(line) {
  const size = line.size ? escapeHtml(line.size) : '—';
  const raw = line.color ? String(line.color).trim() : '';
  const hex = raw && /^#[0-9A-Fa-f]{3,8}$/.test(raw) ? raw : '';
  const colorChip = hex
    ? `<span class="cart-line__color-chip cart-line__color-chip--meta" style="background-color:${hex}" title="${escapeHtml(hex)}"></span>`
    : (raw ? `<span class="cart-line__meta-color">${escapeHtml(raw)}</span>` : '');
  const store = line.storeId ? STORE_LIST.find(s => s.id === line.storeId) : null;
  const storeLabel = store ? escapeHtml(store.name.toUpperCase()) : '—';
  return `
    <p class="cart-line__meta-line cart-line__meta-line--size">
      <span>Size: ${size}</span>${colorChip}
    </p>
    <p class="cart-line__meta-line"><span>Store: ${storeLabel}</span></p>`;
}

function renderCartLineDistanceRow(line) {
  const store = line.storeId ? STORE_LIST.find(s => s.id === line.storeId) : null;
  if (!store || !store.distance) return '';
  return `
    <div class="cart-line__distance">
      ${renderIcon('location', 'app-icon cart-line__distance-icon')}
      <span class="cart-line__distance-text">${escapeHtml(store.distance)} away</span>
    </div>`;
}

function renderCartLineStatusAndCta(line) {
  const lineIdAttr = escapeHtml(line.lineId);
  const st = getNormalizedCartLineStatus(line);
  const store = line.storeId ? STORE_LIST.find(s => s.id === line.storeId) : null;
  const storeName = store ? escapeHtml(store.name) : '';

  if (st === 'confirmed') {
    const codeBit = line.pickupCode ? ` · ${escapeHtml(line.pickupCode)}` : '';
    return {
      statusRow: `
        <div class="cart-line__reservation" role="status">
          <span class="cart-line__badge cart-line__badge--confirmed">Confirmed</span>
          <span class="cart-line__reservation-meta">Pick up at ${storeName || 'store'}${codeBit}</span>
        </div>`,
      cta: `
        <button type="button" class="cart-line__save-store cart-line__save-store--primary cart-line__save-store--figma" data-action="cart-line-pickup" data-cart-line-id="${lineIdAttr}">
          ${icons.navigate}<span>Pickup</span>
        </button>`,
    };
  }
  if (st === 'pending') {
    return {
      statusRow: `
        <div class="cart-line__reservation" role="status">
          <span class="cart-line__badge cart-line__badge--pending">Pending</span>
          <span class="cart-line__reservation-meta">Waiting for ${storeName || 'the store'} to confirm your request</span>
        </div>`,
      cta: `
        <button type="button" class="cart-line__save-store cart-line__save-store--secondary cart-line__save-store--figma" data-action="cart-line-view-reservation" data-cart-line-id="${lineIdAttr}">
          ${icons.clock}<span>View status</span>
        </button>`,
    };
  }
  if (st === 'store_selected') {
    return {
      statusRow: `
        <div class="cart-line__reservation" role="status">
          <span class="cart-line__badge cart-line__badge--progress">In progress</span>
          <span class="cart-line__reservation-meta">${storeName ? `Store: ${storeName} — send your reservation to finish` : 'Almost done'}</span>
        </div>`,
      cta: `
        <button type="button" class="cart-line__save-store cart-line__save-store--figma btn btn-primary button button--primary button--lg button--block" data-action="cart-line-save" data-cart-line-id="${lineIdAttr}">
          <span>Continue reservation</span>
        </button>`,
    };
  }
  return {
    statusRow: ``,
    cta: `
      <button type="button" class="cart-line__save-store cart-line__save-store--figma btn btn-primary button button--primary button--lg button--block" data-action="cart-line-save" data-cart-line-id="${lineIdAttr}">
        <span>Choose store</span>
      </button>`,
  };
}

function renderCartLineRowHTML(line) {
  const p = PRODUCTS.find(pr => pr.id === line.productId);
  if (!p) return '';
  const lineStatus = getNormalizedCartLineStatus(line);
  const qty = getLineQty(line);
  const unit = Number(p.price) || 0;
  const lineTotal = unit * qty;
  const img = p.imageSrc
    ? `<img src="${escapeHtml(p.imageSrc)}" alt="" class="cart-line__img">`
    : `<span class="cart-line__thumb-emoji">${getProductEmoji(p.imgType)}</span>`;
  const lineIdAttr = escapeHtml(line.lineId);
  const { statusRow, cta } = renderCartLineStatusAndCta(line);
  const qtyBlock = qty > 1
    ? `<div class="cart-line__price-block cart-line__price-block--figma">
        <span class="cart-line__price-figma">$${unit}</span>
        <span class="cart-line__price-qty">× ${qty} · $${lineTotal}</span>
      </div>`
    : `<div class="cart-line__price-block cart-line__price-block--figma">
        <span class="cart-line__price-figma">$${unit}</span>
      </div>`;
  return `
  <article class="cart-line cart-line--rich cart-line--figma" role="listitem">
    <div class="cart-line__card-top">
      <button type="button" class="cart-line__media-btn click-layer" data-action="open-cart-line-product" data-cart-line-id="${lineIdAttr}" aria-label="Open product">
        <span class="cart-line__media cart-line__media--figma">${img}</span>
      </button>
      <div class="cart-line__details cart-line__details--figma">
        <span class="cart-line__brand cart-line__brand--figma">${escapeHtml(p.brand)}</span>
        ${lineStatus === 'none' ? '<span class="cart-line__badge cart-line__badge--new cart-line__badge--inline">Not reserved</span>' : ''}
        <button type="button" class="cart-line__title-link cart-line__title-link--figma click-layer" data-action="open-cart-line-product" data-cart-line-id="${lineIdAttr}">
          ${escapeHtml(p.name)}
        </button>
        ${renderCartLineMetaLines(line)}
        ${qtyBlock}
        ${renderCartLineDistanceRow(line)}
      </div>
    </div>
    ${statusRow}
    <div class="cart-line__toolbar cart-line__toolbar--figma">
      <button type="button" class="cart-line__remove-text" data-action="remove-cart-line" data-cart-line-id="${lineIdAttr}" aria-label="Remove item">
        Remove
      </button>
      <div class="cart-line__qty-stepper" role="group" aria-label="Quantity">
        <button type="button" class="cart-line__qty-btn" data-action="cart-line-dec" data-cart-line-id="${lineIdAttr}" aria-label="Decrease quantity">−</button>
        <span class="cart-line__qty-val" aria-live="polite">${qty}</span>
        <button type="button" class="cart-line__qty-btn" data-action="cart-line-inc" data-cart-line-id="${lineIdAttr}" aria-label="Increase quantity">${renderIcon('add', 'app-icon cart-line__qty-icon')}</button>
      </div>
    </div>
    <div class="cart-line__cta-band">${cta}</div>
  </article>`;
}

function renderCartDrawer() {
  const totalQty = getCartTotalQuantity();
  const promoHTML = renderCartDrawerPromoHTML();
  return `
  <div class="cart-drawer-overlay" id="cart-drawer-overlay" data-action="close-cart-overlay">
    <aside class="cart-drawer cart-drawer--side" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <div class="cart-drawer__head-row">
        <button type="button" class="icon-btn cart-drawer__close" data-action="close-cart" aria-label="Close cart">${icons.xmark}</button>
        <div class="cart-drawer__title-block">
          ${renderIcon('cart', 'app-icon cart-drawer__title-icon')}
          <span id="cart-drawer-item-count" class="cart-drawer-count">${formatCartItemsLabel(totalQty)}</span>
        </div>
      </div>
      ${promoHTML ? `<div id="cart-drawer-promo" class="cart-drawer-promo">${promoHTML}</div>` : `<div id="cart-drawer-promo" class="cart-drawer-promo cart-drawer-promo--empty" aria-hidden="true"></div>`}
      <div id="cart-drawer-body" class="cart-drawer__body">${renderCartDrawerBodyInnerHTML()}</div>
      <footer id="cart-drawer-footer" class="cart-drawer__footer">${renderCartDrawerFooterInnerHTML()}</footer>
    </aside>
  </div>`;
}

function openCart() {
  closeLocationPicker();
  closeUserMenu();
  if (typeof dismissQuickViewSync === 'function') dismissQuickViewSync();
  if (typeof dismissProductDetailsOverlaySync === 'function') dismissProductDetailsOverlaySync();
  if (document.getElementById('cart-drawer-overlay')) return;
  phoneFrame.insertAdjacentHTML('beforeend', renderCartDrawer());
  requestAnimationFrame(() => {
    const el = document.getElementById('cart-drawer-overlay');
    if (el) el.classList.add('open');
  });
}

function closeCart() {
  const el = document.getElementById('cart-drawer-overlay');
  if (!el) return;
  el.classList.remove('open');
  setTimeout(() => {
    const still = document.getElementById('cart-drawer-overlay');
    if (still && !still.classList.contains('open')) still.remove();
  }, 280);
}

function removeCartLine(lineId) {
  if (!lineId || !state.cart) return;
  state.cart = state.cart.filter(l => l.lineId !== lineId);
  if (state.activeCartLineId === lineId) state.activeCartLineId = null;
  if (state.reservationCartLineId === lineId) state.reservationCartLineId = null;
  persistCartToStorage();
  showToast('Removed from cart');
  refreshCartDrawerIfOpen();
  renderCurrentScreen();
  updateNavDemoBar();
}

function cartLineQtyInc(lineId) {
  const line = state.cart?.find(l => l.lineId === lineId);
  if (!line) return;
  const next = getLineQty(line) + 1;
  line.quantity = Math.min(99, next);
  persistCartToStorage();
  refreshCartDrawerIfOpen();
  renderCurrentScreen();
  updateNavDemoBar();
}

function cartLineQtyDec(lineId) {
  const line = state.cart?.find(l => l.lineId === lineId);
  if (!line) return;
  const q = getLineQty(line);
  if (q <= 1) return;
  line.quantity = q - 1;
  persistCartToStorage();
  refreshCartDrawerIfOpen();
  renderCurrentScreen();
  updateNavDemoBar();
}

function startSaveFromCartLine(lineId) {
  const line = state.cart?.find(l => l.lineId === lineId);
  if (!line) return;
  const p = PRODUCTS.find(x => x.id === line.productId);
  if (!p) return;
  state.selectedProduct = p;
  state.selectedSize = line.size || '';
  state.selectedColor = line.color || '';
  state.activeCartLineId = lineId;
  state.selectedStore = line.storeId ? STORE_LIST.find(s => s.id === line.storeId) || null : null;
  closeCart();
  startReservationFlow(p.storeCount === 1 ? 'singleStore' : 'chooseStore');
}

function openProductFromCartLine(lineId) {
  const line = state.cart?.find(l => l.lineId === lineId);
  if (!line) return;
  closeCart();
  openProduct(line.productId, { cartLineId: lineId });
}

function addSelectedProductToCart() {
  const p = state.selectedProduct;
  if (!p) return;
  if (!state.selectedSize) {
    showSizeRequired();
    return;
  }
  const color = state.selectedColor || (p.colors && p.colors[0]) || '';
  if (!state.cart) state.cart = [];

  if (state.activeCartLineId) {
    const line = state.cart.find(l => l.lineId === state.activeCartLineId);
    if (line) {
      line.size = state.selectedSize;
      line.color = color;
      showToast('Cart updated');
    }
  } else {
    state.cart.push({
      lineId: generateCartLineId(),
      productId: p.id,
      size: state.selectedSize,
      color,
      quantity: 1,
      reservationStatus: 'none',
      storeId: null,
      pickupCode: null,
      reservationExpiry: null,
    });
    showToast('Added to cart');
  }
  persistCartToStorage();
  refreshCartDrawerIfOpen();
  renderCurrentScreen();
}

function ensureFeedSelection(product) {
  if (!product) return { size: '', color: '' };
  if (!state.feedSelections) state.feedSelections = {};
  if (!state.feedSelections[product.id]) {
    state.feedSelections[product.id] = {
      size: product.sizes[0] || '',
      color: product.colors[0] || '',
    };
  } else {
    const s = state.feedSelections[product.id];
    if (s.size && !product.sizes.includes(s.size)) s.size = product.sizes[0] || '';
    if (s.color && product.colors.length && !product.colors.includes(s.color)) s.color = product.colors[0] || '';
    if (!s.size && product.sizes.length) s.size = product.sizes[0];
    if (!s.color && product.colors.length) s.color = product.colors[0];
  }
  return state.feedSelections[product.id];
}

function setFeedCardSize(productId, size) {
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p || !size || !p.sizes.includes(size)) return;
  ensureFeedSelection(p);
  state.feedSelections[productId].size = size;
  if (state.quickViewProductId === productId) {
    refreshQuickViewIfOpen();
    return;
  }
  renderCurrentScreen();
}

function setFeedCardColor(productId, color) {
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p || !color || !p.colors.includes(color)) return;
  ensureFeedSelection(p);
  state.feedSelections[productId].color = color;
  if (state.quickViewProductId === productId) {
    refreshQuickViewIfOpen();
    return;
  }
  renderCurrentScreen();
}

function addProductToCartFromFeed(productId) {
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) return;
  const sel = ensureFeedSelection(p);
  if (!sel.size) {
    showToast('Select a size');
    return;
  }
  const colorVal = sel.color || p.colors[0] || '';
  if (!state.cart) state.cart = [];
  state.cart.push({
    lineId: generateCartLineId(),
    productId: p.id,
    size: sel.size,
    color: colorVal,
    quantity: 1,
    reservationStatus: 'none',
    storeId: null,
    pickupCode: null,
    reservationExpiry: null,
  });
  persistCartToStorage();
  showToast('Added to cart');
  refreshCartDrawerIfOpen();
  if (state.quickViewProductId === productId && typeof dismissQuickViewSync === 'function') {
    dismissQuickViewSync();
  }
  renderCurrentScreen();
}

function closeCartAndGoSearch() {
  closeCart();
  navigate('search');
}
