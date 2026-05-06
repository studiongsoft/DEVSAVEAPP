/* ============================================
   CORE – Navigation
   ============================================ */

function navigate(screenName, push = true) {
  closeLocationPicker();
  closeCart();
  if (typeof closeSizeChartOverlay === 'function') closeSizeChartOverlay();
  if (typeof dismissQuickViewSync === 'function') dismissQuickViewSync();
  if (typeof dismissProductDetailsOverlaySync === 'function') dismissProductDetailsOverlaySync();
  // Ensure demo data is populated for screens that need it
  if ((screenName === 'productDetails' || screenName === 'chooseStore' ||
       screenName === 'pending' || screenName === 'confirmed' ||
       screenName === 'pickup' || screenName === 'rejected') && !state.selectedProduct) {
    state.selectedProduct = PRODUCTS[0];
    if (!state.selectedSize) state.selectedSize = 'M';
    if (!state.selectedColor) state.selectedColor = PRODUCTS[0].colors[0];
  }
  if ((screenName === 'chooseStore' || screenName === 'pending' ||
       screenName === 'confirmed' || screenName === 'pickup' ||
       screenName === 'rejected') && !state.selectedStore) {
    state.selectedStore = STORE_LIST[0];
    state.reservationExpiry = state.reservationExpiry || getExpiryTime();
    state.pickupCode = state.pickupCode || 'R-4872';
  }

  if (push && state.currentScreen !== screenName) {
    state.previousScreens.push(state.currentScreen);
  }
  state.currentScreen = screenName;
  renderCurrentScreen();
  updateNavDemoBar();
}

function goBack() {
  closeLocationPicker();
  closeCart();
  if (typeof closeSizeChartOverlay === 'function') closeSizeChartOverlay();
  if (typeof dismissQuickViewSync === 'function') dismissQuickViewSync();
  if (state.productOverlayProductId && typeof closeProductOverlay === 'function') {
    closeProductOverlay();
    return;
  }
  if (state.previousScreens.length > 0) {
    const prev = state.previousScreens.pop();
    state.currentScreen = prev;
    renderCurrentScreen(true);
    updateNavDemoBar();
  }
}
