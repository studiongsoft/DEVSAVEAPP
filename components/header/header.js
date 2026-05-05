/* ============================================
   COMPONENT – Header
   ============================================ */

function getHeaderLocationTitle() {
  const mode = state.searchLocationMode || 'current';
  if (mode === 'address' && state.searchAddress) {
    const s = state.searchAddress;
    return s.length > 22 ? `${s.slice(0, 19)}…` : s;
  }
  return state.currentLocationLabel || 'Near me';
}

function getHeaderLocationAriaLabel() {
  const mode = state.searchLocationMode || 'current';
  if (mode === 'address' && state.searchAddress) {
    return `Search near ${state.searchAddress}, ${state.radiusKm} kilometer radius. Tap to change`;
  }
  return `Search near ${state.currentLocationLabel || 'my location'}, ${state.radiusKm} kilometer radius. Tap to change`;
}

function logoHTML() {
  return `<button type="button" class="header-logo" id="logo-btn" data-action="navigate" data-screen="search" aria-label="Save - Home">
    <img class="header-logo__img" src="assets/images/logosave.svg" alt="save">
  </button>`;
}

function headerCartButtonHTML() {
  const n = getCartTotalQuantity();
  const label = n ? `Shopping cart, ${n} items` : 'Shopping cart';
  return `
  <button type="button" class="header-cart-btn icon-btn" data-action="open-cart" aria-label="${escapeHtml(label)}">
    <span class="header-cart-icon" aria-hidden="true"></span>
    ${n ? `<span class="header-cart-badge" aria-hidden="true">${n > 99 ? '99+' : n}</span>` : ''}
  </button>`;
}

function headerHTML(showBack = false, transparent = false) {
  const locTitle = escapeHtml(getHeaderLocationTitle());
  const locAria = escapeHtml(getHeaderLocationAriaLabel());

  return `
  <header class="app-header${showBack ? ' app-header--back' : ''}${transparent ? ' transparent' : ''}">
    <div class="header-inline-row">
      ${showBack ? `<button class="icon-btn header-back" data-action="back" aria-label="Go back" id="back-btn">${icons.back}</button>` : ''}
      ${logoHTML()}
    </div>
    <div class="header-actions">
      <button type="button" class="location-chip" id="location-chip" data-action="open-location-picker" aria-label="${locAria}">
        <svg class="location-chip__pin" width="10" height="12" viewBox="0 0 10 12" fill="none" aria-hidden="true" focusable="false">
          <path d="M5 0.75C2.76 0.75 0.95 2.56 0.95 4.8C0.95 7.7 5 11.25 5 11.25C5 11.25 9.05 7.7 9.05 4.8C9.05 2.56 7.24 0.75 5 0.75Z" fill="currentColor"/>
          <circle cx="5" cy="4.8" r="1.35" fill="white"/>
        </svg>
        <span>${locTitle}</span>
      </button>
      ${headerCartButtonHTML()}
      <button class="icon-btn" aria-label="Menu" id="menu-btn" data-action="open-user-menu">${icons.menu}</button>
    </div>
  </header>`;
}

function refreshLocationPickerIfOpen() {
  const el = document.getElementById('location-picker-overlay');
  if (!el) return;
  el.outerHTML = renderLocationPicker();
}

function renderLocationPicker() {
  const mode = state.searchLocationMode || 'current';
  const escapedAddr = escapeHtml(state.searchAddress || '');

  return `
  <div class="location-picker-overlay open" id="location-picker-overlay" data-action="close-location-picker-overlay">
    <div class="location-picker-drawer" role="dialog" aria-modal="true" aria-label="Search location">
      <div class="location-picker-handle"></div>
      <div class="location-picker-header">
        <h2 class="location-picker-title">Search location</h2>
        <button type="button" class="icon-btn" data-action="close-location-picker" aria-label="Close">${icons.xmark}</button>
      </div>
      <p class="location-picker-caption">Same settings as on the Search screen — change anytime from here.</p>

      <div class="location-picker-section">
        <p class="filter-label">Location</p>
        <div class="filter-options search-location-mode" role="radiogroup" aria-label="Search location type">
          <button type="button"
            class="filter-opt chip chip--filter chip--sm${mode === 'current' ? ' selected chip--active' : ''}"
            data-action="select-search-location-mode"
            data-location-mode="current"
            aria-pressed="${mode === 'current'}"
            aria-label="Around my device location">${icons.location} My location</button>
          <button type="button"
            class="filter-opt chip chip--filter chip--sm${mode === 'address' ? ' selected chip--active' : ''}"
            data-action="select-search-location-mode"
            data-location-mode="address"
            aria-pressed="${mode === 'address'}"
            aria-label="Around an address">Address</button>
        </div>
        <label class="search-address-card location-picker-address-wrap${mode === 'address' ? '' : ' search-address-card--disabled'}">
          <span class="search-address-card__label">Address or city</span>
          <input type="text"
            class="search-address-card__input"
            id="location-picker-address-input"
            placeholder="Kfar Saba"
            value="${escapedAddr}"
            aria-label="Address or city"
            autocomplete="street-address"
            ${mode === 'address' ? '' : 'disabled'}>
        </label>
      </div>

      <div class="location-picker-section">
        <p class="filter-label">Search radius</p>
        <div class="filter-wrap search-radius-row">${renderSearchRadiusRowInnerHTML({ inputId: 'search-radius-custom-input-picker' })}</div>
      </div>

      <button type="button" class="btn btn-primary button button--primary button--lg button--block location-picker-done" data-action="apply-location-picker">
        Save location
      </button>
    </div>
  </div>`;
}

function openLocationPicker() {
  closeUserMenu();
  closeCart();
  if (typeof dismissQuickViewSync === 'function') dismissQuickViewSync();
  if (typeof dismissProductDetailsOverlaySync === 'function') dismissProductDetailsOverlaySync();
  if (document.getElementById('location-picker-overlay')) return;
  syncSearchFieldsFromForm();
  phoneFrame.insertAdjacentHTML('beforeend', renderLocationPicker());
  setTimeout(() => {
    if (state.searchLocationMode !== 'address') return;
    const inp = document.getElementById('location-picker-address-input');
    if (inp) inp.focus();
  }, 50);
}

function closeLocationPicker() {
  const el = document.getElementById('location-picker-overlay');
  if (!el) return;
  el.classList.remove('open');
  setTimeout(() => el.remove(), 180);
}

function applyLocationPicker() {
  syncSearchFieldsFromForm();
  if (state.searchLocationMode === 'current') {
    state.searchAddress = '';
  }
  if (state.searchLocationMode === 'address' && !state.searchAddress) {
    showToast('Enter an address or choose My location');
    return;
  }
  closeLocationPicker();
  renderCurrentScreen();
  showToast('Location updated');
}
