/* ============================================
   HANDLERS – Product
   ============================================ */

function openProduct(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  state.selectedProduct = product;
  state.selectedSize = '';
  state.selectedColor = '';
  state.selectedStore = null;
  navigate('productDetails');
}

function isCsvProduct(product) {
  return product?.source === 'csv';
}

function selectSize(size) {
  state.selectedSize = size;
  renderCurrentScreen();
}

function selectColor(color) {
  state.selectedColor = color;
  renderCurrentScreen();
}

function expandDesc() {
  const desc = document.getElementById('product-desc');
  const btn = document.getElementById('read-more-btn');
  if (desc && state.selectedProduct) {
    desc.innerHTML = state.selectedProduct.description;
    if (btn) btn.remove();
  }
}

function showSizeRequired() {
  showToast('Select your size first');
  const sizeSection = document.querySelector('.filter-group:nth-child(2)');
  if (sizeSection) {
    sizeSection.scrollIntoView({ behavior: 'smooth' });
  }
}

function toggleFav(event, productId) {
  if (event) event.stopPropagation();
  const product = PRODUCTS.find(p => p.id === productId);

  if (isCsvProduct(product)) {
    showToast('This item can only show nearby stores');
    return;
  }

  if (!state.isRegistered) {
    state.authReturnScreen = state.currentScreen;
    state.pendingSaveProductId = productId;
    navigate('signup');
    return;
  }

  applyFavoriteToggle(productId);
}

function applyFavoriteToggle(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  if (isCsvProduct(product)) {
    showToast('This item can only show nearby stores');
    return;
  }

  product.isFav = !product.isFav;
  if (state.selectedProduct?.id === productId) {
    state.selectedProduct.isFav = product.isFav;
  }
  showToast(product.isFav ? '❤️ Added to favorites' : 'Removed from favorites');

  // Update just the fav button if possible
  const favBtn = document.getElementById(`fav-btn-${productId}`);
  if (favBtn) {
    favBtn.className = `product-card-fav${product.isFav ? ' active' : ''}`;
    favBtn.innerHTML = product.isFav ? icons.heartFilled : icons.heart;
    favBtn.setAttribute('aria-label', product.isFav ? 'Remove from favorites' : 'Add to favorites');
  }
  const heroFav = document.getElementById('hero-fav-btn');
  if (heroFav) {
    heroFav.className = `hero-fav-btn${product.isFav ? ' active' : ''}`;
    heroFav.innerHTML = product.isFav ? icons.heartFilled : icons.heart;
  }
  const saveFavBtn = document.getElementById('save-fav-btn');
  if (saveFavBtn) {
    saveFavBtn.innerHTML = `${icons.heart} ${product.isFav ? 'Saved to favorites' : 'Save to favorites'}`;
  }
}
