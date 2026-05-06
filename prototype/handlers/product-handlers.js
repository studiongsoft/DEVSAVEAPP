/* ============================================
   HANDLERS – Product
   ============================================ */

function openProduct(productId, options = {}) {
  if (typeof dismissQuickViewSync === 'function') dismissQuickViewSync();
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  state.selectedProduct = product;

  if (options.cartLineId && state.cart?.length) {
    const line = state.cart.find(l => l.lineId === options.cartLineId);
    if (line) {
      state.activeCartLineId = options.cartLineId;
      state.selectedSize = line.size || '';
      state.selectedColor = line.color || '';
      state.selectedStore = null;
      openProductDetailsOverlay();
      return;
    }
  }

  state.activeCartLineId = null;
  const feedSel = state.feedSelections?.[productId];
  if (feedSel) {
    state.selectedSize = feedSel.size || '';
    state.selectedColor = feedSel.color || '';
  } else {
    state.selectedSize = '';
    state.selectedColor = '';
  }
  state.selectedStore = null;
  openProductDetailsOverlay();
}

function selectSize(size) {
  state.selectedSize = size;
  if (state.productOverlayProductId && typeof refreshProductDetailsOverlayIfOpen === 'function') {
    refreshProductDetailsOverlayIfOpen();
  } else {
    renderCurrentScreen();
  }
  if (typeof refreshSizeChartOverlayIfOpen === 'function') refreshSizeChartOverlayIfOpen();
}

function selectColor(color) {
  state.selectedColor = color;
  if (state.productOverlayProductId && typeof refreshProductDetailsOverlayIfOpen === 'function') {
    refreshProductDetailsOverlayIfOpen();
  } else {
    renderCurrentScreen();
  }
}

function toggleProductDesc() {
  const preview = document.getElementById('product-desc-preview');
  const full = document.getElementById('product-desc-full');
  const btn = document.getElementById('read-more-btn');
  if (!preview || !full || !btn) return;

  const expanded = btn.getAttribute('aria-expanded') === 'true';
  if (expanded) {
    preview.hidden = false;
    full.hidden = true;
    btn.textContent = 'Read more';
    btn.setAttribute('aria-expanded', 'false');
  } else {
    preview.hidden = true;
    full.hidden = false;
    btn.textContent = 'Read less';
    btn.setAttribute('aria-expanded', 'true');
  }
}

function showSizeRequired() {
  showToast('Select your size first');
  const sizeSection = document.querySelector('.size-selector')?.closest('.filter-group');
  if (sizeSection) {
    sizeSection.scrollIntoView({ behavior: 'smooth' });
  }
}

function toggleFeedProductFavorite(productId) {
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) return;
  p.isFav = !p.isFav;
  renderCurrentScreen();
}

function scrollFeedSizeRail(productId, dir) {
  const el = document.getElementById(`feed-size-rail-${productId}`);
  if (!el) return;
  const delta = Number(dir) === -1 ? -48 : 48;
  el.scrollBy({ top: delta, behavior: 'smooth' });
}

function toggleFeedSwatchesExpand(productId) {
  if (!productId) return;
  if (!state.feedSwatchesExpanded) state.feedSwatchesExpanded = {};
  state.feedSwatchesExpanded[productId] = !state.feedSwatchesExpanded[productId];
  if (state.quickViewProductId === productId && typeof refreshQuickViewIfOpen === 'function') {
    refreshQuickViewIfOpen();
    return;
  }
  renderCurrentScreen();
}

/**
 * Start SAVE / reservation from the results feed card (primary SAVE CTA).
 * Inline + on the image adds to cart only.
 */
function startSaveFromFeedCard(productId) {
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) return;

  const sel = ensureFeedSelection(p);
  if (!sel.size) {
    showToast('Select a size');
    return;
  }

  const colorVal = sel.color || (p.colors && p.colors[0]) || '';
  const lineId = findOrCreateCartLineForVariant(p.id, sel.size, colorVal);
  state.activeCartLineId = lineId;
  state.selectedProduct = p;
  state.selectedSize = sel.size;
  state.selectedColor = colorVal;
  state.selectedStore = null;
  refreshCartDrawerIfOpen();
  renderCurrentScreen();
  startReservationFlow(p.storeCount === 1 ? 'singleStore' : 'chooseStore');
}

/**
 * SAVE from product sheet: ensure a cart line exists, then start reservation.
 * @param {'chooseStore'|'singleStore'} action
 */
function startReservationFlowWithCartLine(action) {
  const p = state.selectedProduct;
  if (!p) return;
  if (!state.selectedSize) {
    showSizeRequired();
    return;
  }
  const color = state.selectedColor || (p.colors && p.colors[0]) || '';
  let lineId = state.activeCartLineId;
  if (lineId) {
    const line = state.cart?.find(l => l.lineId === lineId);
    if (line) {
      line.size = state.selectedSize;
      line.color = color;
      persistCartToStorage();
    } else {
      lineId = findOrCreateCartLineForVariant(p.id, state.selectedSize, color);
      state.activeCartLineId = lineId;
    }
  } else {
    lineId = findOrCreateCartLineForVariant(p.id, state.selectedSize, color);
    state.activeCartLineId = lineId;
  }
  refreshCartDrawerIfOpen();
  if (typeof refreshProductDetailsOverlayIfOpen === 'function') refreshProductDetailsOverlayIfOpen();
  renderCurrentScreen();
  startReservationFlow(action);
}

