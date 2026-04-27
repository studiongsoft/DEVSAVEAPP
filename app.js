/* ============================================
   SAVE APP – Main Application JS
   Full multi-screen prototype
   ============================================ */

'use strict';

// ── MOCK DATA ────────────────────────────────────────────────────────────────

const PRODUCTS = [
  {
    id: 'p1',
    name: 'Midi Flare Dress',
    brand: 'Zara',
    price: 89,
    category: 'Dresses',
    gender: 'Women',
    colors: ['#1A1A1E', '#4A3728', '#C8B8A2'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description: 'An elegant midi flare dress with a structured silhouette and subtle belt detail. Crafted from premium fabric with clean lines.',
    matchType: 'exact',
    storeCount: 3,
    nearestDist: '300m',
    imgType: 'dress',
    isFav: false,
  },
  {
    id: 'p2',
    name: 'Wide-Leg Trousers',
    brand: 'H&M',
    price: 45,
    category: 'Trousers',
    gender: 'Women',
    colors: ['#1A1A1E', '#E8E0D5', '#8B7355'],
    sizes: ['XS', 'S', 'M', 'L'],
    description: 'High-waisted wide-leg trousers in a flowing fabric. Versatile for both casual and formal occasions.',
    matchType: 'exact',
    storeCount: 2,
    nearestDist: '1.2km',
    imgType: 'trousers',
    isFav: false,
  },
  {
    id: 'p3',
    name: 'Oversized Blazer',
    brand: 'Mango',
    price: 119,
    category: 'Jackets',
    gender: 'Women',
    colors: ['#8B7355', '#F0EDE8', '#1A1A1E'],
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'A relaxed oversized blazer with a structured shoulder and double-button closure.',
    matchType: 'similar',
    storeCount: 1,
    nearestDist: '2.1km',
    imgType: 'blazer',
    isFav: false,
  },
  {
    id: 'p4',
    name: 'Slip Midi Skirt',
    brand: 'Renuar',
    price: 62,
    category: 'Skirts',
    gender: 'Women',
    colors: ['#C8B8A2', '#1A1A1E', '#8B7355'],
    sizes: ['XS', 'S', 'M'],
    description: 'Sleek satin-finish slip skirt with a side slit. Effortlessly pairs with knitwear or blouses.',
    matchType: 'similar',
    storeCount: 4,
    nearestDist: '450m',
    imgType: 'skirt',
    isFav: true,
  },
];

const STORE_LIST = [
  {
    id: 's1',
    name: 'Azrieli Mall',
    chain: 'Zara',
    address: '1 Azrieli Center, Tel Aviv',
    distance: '300m',
    distanceMeter: 300,
    open: true,
    hours: 'Open until 22:00',
    stock: 'in_stock',
    sizesAvailable: ['XS', 'S', 'M', 'L'],
  },
  {
    id: 's2',
    name: 'Dizengoff Center',
    chain: 'H&M',
    address: '50 Dizengoff St, Tel Aviv',
    distance: '1.1km',
    distanceMeter: 1100,
    open: true,
    hours: 'Open until 21:00',
    stock: 'low_stock',
    sizesAvailable: ['S', 'M'],
  },
  {
    id: 's3',
    name: 'Ramat Aviv Mall',
    chain: 'Renuar',
    address: '40 Einstein St, Tel Aviv',
    distance: '3.4km',
    distanceMeter: 3400,
    open: false,
    hours: 'Opens at 09:00',
    stock: 'in_stock',
    sizesAvailable: ['XS', 'S', 'M', 'L', 'XL'],
  },
];

const OFFERS = [
  {
    id: 'o1',
    store: 'Zara | Azrieli Mall',
    discount: '20%',
    discountType: 'Discount',
    validUntil: '30.6.26',
    status: 'new',
    brand: 'ZARA',
  },
  {
    id: 'o2',
    store: 'H&M | Azrieli Mall',
    discount: '10%',
    discountType: 'Discount',
    validUntil: '30.6.26',
    status: 'used',
    brand: 'H&M',
  },
];

// ── APP STATE ─────────────────────────────────────────────────────────────────

const state = {
  currentScreen: 'search',
  previousScreens: [],
  searchQuery: '',
  selectedCategories: [],
  selectedGender: '',
  selectedSizes: [],
  selectedColors: [],
  priceMin: '',
  priceMax: '',
  radiusKm: 5,
  selectedProduct: null,
  selectedSize: '',
  selectedColor: '',
  selectedStore: null,
  reservationStatus: 'not_started', // not_started | store_selected | request_sent | pending | confirmed | rejected | expired | collected
  reservationExpiry: null,
  pickupCode: null,
  isFavorite: false,
  isRegistered: false,
  userProfile: null,
  authReturnScreen: 'search',
  pendingSaveProductId: null,
  signupStep: 1,
  signupDraft: {
    email: '',
    phone: '',
    password: '',
    gender: '',
    age: '',
  },
};

// ── ICONS ─────────────────────────────────────────────────────────────────────

const icons = {
  search: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"/></svg>`,
  mic: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 1 1 6 0v8.25a3 3 0 0 1-3 3Z"/></svg>`,
  location: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"/></svg>`,
  back: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5"/></svg>`,
  menu: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"/></svg>`,
  heart: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"/></svg>`,
  heartFilled: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z"/></svg>`,
  check: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/></svg>`,
  clock: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/></svg>`,
  xmark: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/></svg>`,
  navigate: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498 4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 0 0-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0Z"/></svg>`,
  store: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 21v-7.5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349M3.75 21V9.349m0 0a3.001 3.001 0 0 0 3.75-.615A2.993 2.993 0 0 0 9.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 0 0 2.25 1.016c.896 0 1.7-.393 2.25-1.015a3.001 3.001 0 0 0 3.75.614m-16.5 0a3.004 3.004 0 0 1-.621-4.72l1.189-1.19A1.5 1.5 0 0 1 5.378 3h13.243a1.5 1.5 0 0 1 1.06.44l1.19 1.189a3 3 0 0 1-.621 4.72M6.75 18h3.75a.75.75 0 0 0 .75-.75V13.5a.75.75 0 0 0-.75-.75H6.75a.75.75 0 0 0-.75.75v3.75c0 .414.336.75.75.75Z"/></svg>`,
  tag: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9.568 3H5.25A2.25 2.25 0 0 0 3 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 0 0 5.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 0 0 9.568 3Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M6 6h.008v.008H6V6Z"/></svg>`,
  exclamation: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"/></svg>`,
  star: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z"/></svg>`,
  copy: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75"/></svg>`,
};

// ── PRODUCT COLOR GRADIENTS ───────────────────────────────────────────────────

function getProductGradient(type) {
  const gradients = {
    dress: 'linear-gradient(145deg, #2A2A2A 0%, #1A1A1E 60%, #3A3A42 100%)',
    trousers: 'linear-gradient(145deg, #6B5E4E 0%, #4A3728 60%, #8B7355 100%)',
    blazer: 'linear-gradient(145deg, #C8B8A2 0%, #B8A892 60%, #D8C8B2 100%)',
    skirt: 'linear-gradient(145deg, #8B8982 0%, #6E6B63 60%, #A8A49C 100%)',
  };
  return gradients[type] || 'linear-gradient(145deg, #E4E4E7 0%, #D4D4D8 100%)';
}

function getProductEmoji(type) {
  const emojis = { dress: '👗', trousers: '👖', blazer: '🧥', skirt: '👗' };
  return emojis[type] || '👔';
}

// ── SCREEN RENDERER ──────────────────────────────────────────────────────────

const app = document.getElementById('app');

function createPhoneFrame() {
  const frame = document.createElement('div');
  frame.className = 'phone-frame';
  frame.id = 'phone-frame';
  app.appendChild(frame);
  return frame;
}

let phoneFrame = createPhoneFrame();

// ── NAVIGATION ────────────────────────────────────────────────────────────────

function navigate(screenName, push = true) {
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
  if (state.previousScreens.length > 0) {
    const prev = state.previousScreens.pop();
    state.currentScreen = prev;
    renderCurrentScreen(true);
    updateNavDemoBar();
  }
}

// ── LOGO HTML ─────────────────────────────────────────────────────────────────

function logoHTML() {
  return `<div class="header-logo" id="logo-btn" onclick="navigate('search')" role="button" aria-label="Save - Home">
    <span class="logo-s">S</span><span class="logo-a1">a</span><span class="logo-v">v</span><span class="logo-e">e</span>
  </div>`;
}

function headerHTML(showBack = false, transparent = false) {
  return `
  <header class="app-header${transparent ? ' transparent' : ''}">
    <div style="display:flex;align-items:center;gap:8px;">
      ${showBack ? `<button class="icon-btn header-back" onclick="goBack()" aria-label="Go back" id="back-btn">${icons.back}</button>` : ''}
      ${logoHTML()}
    </div>
    <div class="header-actions">
      <div class="location-chip" id="location-chip" aria-label="Current location: Tel Aviv">
        <span class="loc-dot"></span>
        <span>Tel Aviv</span>
      </div>
      <button class="icon-btn" aria-label="Menu" id="menu-btn" onclick="openUserMenu()">${icons.menu}</button>
    </div>
  </header>`;
}

// ── SCREEN: SEARCH ────────────────────────────────────────────────────────────

function renderSearch() {
  return `
  ${headerHTML(false)}
  <div class="screen-content">

    <div class="search-hero">
      <div class="search-wrap" style="margin-bottom:20px;">
        <span class="search-icon-left">${icons.search}</span>
        <input 
          type="text"
          class="search-input"
          id="search-query-input"
          placeholder="Search for an item..."
          value="${state.searchQuery}"
          aria-label="Search for an item"
          autocomplete="off"
        >
      </div>
    </div>

    <div style="padding:0 20px 16px;">
      <p class="filter-label">Quick categories</p>
    </div>
    <div class="quick-categories" id="quick-categories">
      ${[
        { label: 'Dresses', emoji: '👗', color: '#2A2A2A' },
        { label: 'Tops', emoji: '👕', color: '#8B7355' },
        { label: 'Shoes', emoji: '👠', color: '#C8927A' },
        { label: 'Bags', emoji: '👜', color: '#4A6741' },
        { label: 'Jackets', emoji: '🧥', color: '#3A4A6B' },
        { label: 'Skirts', emoji: '🩱', color: '#8B4A6B' },
        { label: 'Jeans', emoji: '👖', color: '#2D4B8E' },
        { label: 'Accessories', emoji: '💍', color: '#6B5E4E' },
      ].map((c, i) => `
        <div class="quick-cat${state.selectedCategories.includes(c.label) ? ' selected' : ''}" 
             id="cat-btn-${c.label.toLowerCase()}"
             onclick="toggleCategory('${c.label}')" 
             role="button" 
             aria-label="${c.label}" 
             aria-pressed="${state.selectedCategories.includes(c.label)}">
          <div class="quick-cat-icon" style="background:${c.color}22;">
            <span style="font-size:26px;">${c.emoji}</span>
          </div>
          <span class="quick-cat-label">${c.label}</span>
        </div>
      `).join('')}
    </div>

    <!-- Filters Section -->
    <div style="border-top:1px solid var(--ink-100);margin-top:8px;">
      
      <div class="filter-group">
        <p class="filter-label">Gender</p>
        <div class="filter-options">
          ${['Women', 'Men', 'Kids', 'Unisex'].map(g => `
            <button class="filter-opt${state.selectedGender === g ? ' selected' : ''}" 
                    id="gender-${g.toLowerCase()}"
                    onclick="selectGender('${g}')"
                    aria-label="${g}" aria-pressed="${state.selectedGender === g}">
              ${g}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="filter-group">
        <p class="filter-label">Size</p>
        <div class="filter-options">
          ${['XS','S','M','L','XL','2XL'].map(s => `
            <button class="filter-opt${state.selectedSizes.includes(s) ? ' selected' : ''}" 
                    id="size-filter-${s}"
                    onclick="toggleSize('${s}')"
                    aria-label="Size ${s}" aria-pressed="${state.selectedSizes.includes(s)}">
              ${s}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="filter-group">
        <p class="filter-label">Price range</p>
        <div class="price-range">
          <input type="number" class="price-input" id="price-min" placeholder="Min $" value="${state.priceMin}" aria-label="Minimum price">
          <span class="price-separator">—</span>
          <input type="number" class="price-input" id="price-max" placeholder="Max $" value="${state.priceMax}" aria-label="Maximum price">
        </div>
      </div>

      <div class="filter-group">
        <p class="filter-label">Search radius</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${[1,2,5,10,20].map(r => `
            <button class="filter-opt${state.radiusKm === r ? ' selected' : ''}"
                    id="radius-${r}"
                    onclick="selectRadius(${r})"
                    aria-label="${r} km radius" aria-pressed="${state.radiusKm === r}">
              ${r} km
            </button>
          `).join('')}
        </div>
      </div>
    </div>

    <!-- Recent Searches -->
    <div style="padding:0 20px 8px; margin-top:4px;">
      <p class="filter-label">Recent searches</p>
    </div>
    <div class="recent-searches">
      ${['Black midi dress', 'Nike sneakers', 'Leather tote bag'].map(q => `
        <div class="recent-item" onclick="setSearch('${q}')" role="button" aria-label="Search for ${q}">
          <span style="color:var(--ink-300);flex-shrink:0;">${icons.search}</span>
          <span class="recent-item-text">${q}</span>
          <span style="color:var(--ink-200);" aria-hidden="true">↗</span>
        </div>
      `).join('')}
    </div>

    <div class="gap-spacer"></div>
  </div>

  <!-- Bottom action bar -->
  <div class="bottom-bar">
    <button class="btn btn-primary" id="search-submit-btn" onclick="submitSearch()" aria-label="Search nearby">
      ${icons.search}
      Search nearby
    </button>
    <p id="search-validation-msg" style="color:var(--save-red);font-size:13px;text-align:center;display:none;" role="alert">
      Enter a product or choose a category
    </p>
  </div>`;
}

// ── SCREEN: SEARCH RESULTS ────────────────────────────────────────────────────

function renderResults() {
  const allChips = [
    state.searchQuery && `"${state.searchQuery}"`,
    ...state.selectedCategories,
    state.selectedGender,
    ...state.selectedSizes.map(s => `Size ${s}`),
  ].filter(Boolean);

  const exactProducts = PRODUCTS.filter(p => p.matchType === 'exact');
  const similarProducts = PRODUCTS.filter(p => p.matchType === 'similar');

  return `
  ${headerHTML(true)}
  
  <!-- Query bar -->
  <div class="query-bar">
    <div class="query-info">
      <span class="query-count">${PRODUCTS.length} items found nearby</span>
      <button class="query-edit" onclick="navigate('search')" aria-label="Edit search">Edit search</button>
    </div>
    <div class="chips-row" role="list" aria-label="Active filters">
      ${allChips.map(chip => `
        <div class="chip filter-active" role="listitem">
          ${chip}
          <span class="chip-remove" aria-label="Remove ${chip}">✕</span>
        </div>
      `).join('')}
    </div>
  </div>

  <!-- Sort bar -->
  <div class="sort-bar">
    <span class="sort-label">Sort by</span>
    <div class="sort-options" role="group" aria-label="Sort options">
      <button class="sort-opt active" id="sort-best" onclick="setSort('best')" aria-pressed="true">Best match</button>
      <button class="sort-opt" id="sort-closest" onclick="setSort('closest')" aria-pressed="false">Closest</button>
      <button class="sort-opt" id="sort-price" onclick="setSort('price')" aria-pressed="false">Price ↑</button>
    </div>
  </div>

  <div class="screen-content">
    <!-- Exact matches -->
    <div style="padding:16px 20px 8px;">
      <p style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:var(--ink-400);">Exact matches</p>
    </div>
    <div class="product-grid" role="list" aria-label="Exact matching products">
      ${exactProducts.map(p => renderProductCard(p)).join('')}
    </div>

    <!-- Similar items -->
    <div style="padding:16px 20px 8px;border-top:1px solid var(--ink-100);margin-top:8px;">
      <p style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:var(--ink-400);">Similar items</p>
    </div>
    <div class="product-grid" role="list" aria-label="Similar products">
      ${similarProducts.map(p => renderProductCard(p)).join('')}
    </div>
    <div class="gap-spacer"></div>
  </div>`;
}

// ── SCREEN: FAVORITES ─────────────────────────────────────────────────────────

function renderFavorites() {
  const savedProducts = PRODUCTS.filter(p => p.isFav);

  return `
  ${headerHTML(true)}
  <div class="screen-content">
    <div class="section-header">
      <h1 class="section-title">My saved items</h1>
      <p class="section-subtitle">${savedProducts.length ? `${savedProducts.length} items saved to your favorites.` : 'Items you save will appear here.'}</p>
    </div>

    ${savedProducts.length ? `
      <div class="product-grid" role="list" aria-label="Saved products">
        ${savedProducts.map(p => renderProductCard(p)).join('')}
      </div>
    ` : `
      <div class="empty-state animate-in" style="padding-top:48px;">
        <div class="empty-state-icon">♡</div>
        <h1 class="empty-state-title">No saved items yet</h1>
        <p class="empty-state-subtitle">Tap Save on products you like and they will be kept here.</p>
        <div class="empty-state-actions">
          <button class="btn btn-primary" onclick="navigate('results')" aria-label="Browse products">
            Browse products
          </button>
        </div>
      </div>
    `}
  </div>`;
}

function renderProductCard(product) {
  const isImg = product.id === 'p1';
  return `
  <div class="product-card" id="product-card-${product.id}" 
       onclick="openProduct('${product.id}')" 
       role="listitem" 
       aria-label="${product.name} by ${product.brand}, $${product.price}">
    ${isImg
      ? `<img 
          src="images/black_dress.png" 
          alt="${product.name}" 
          class="product-card-img"
          onerror="this.parentNode.replaceChild(createProductPlaceholder('${product.imgType}'), this)"
        >`
      : `<div class="product-card-img-placeholder" style="background:${getProductGradient(product.imgType)};">
           <span style="font-size:48px;">${getProductEmoji(product.imgType)}</span>
         </div>`
    }
    <div class="product-card-badge">
      <span class="badge ${product.matchType === 'exact' ? 'badge-exact' : 'badge-similar'}">
        ${product.matchType === 'exact' ? 'Exact match' : 'Similar item'}
      </span>
    </div>
    <div class="product-card-body">
      <div class="product-card-brand">${product.brand}</div>
      <div class="product-card-name">${product.name}</div>
      <div class="product-card-price">$${product.price}</div>
      <div class="product-card-meta">
        <div class="product-card-stores">
          ${icons.store}
          ${product.storeCount} stores · ${product.nearestDist}
        </div>
        <button class="product-card-fav${product.isFav ? ' active' : ''}" 
                id="fav-btn-${product.id}"
                onclick="toggleFav(event, '${product.id}')" 
                aria-label="${product.isFav ? 'Remove from favorites' : 'Add to favorites'}">
          ${product.isFav ? icons.heartFilled : icons.heart}
        </button>
      </div>
    </div>
  </div>`;
}

// ── SCREEN: PRODUCT DETAILS ───────────────────────────────────────────────────

function renderProductDetails() {
  const p = state.selectedProduct;
  if (!p) return renderSearch();
  const isImg = p.id === 'p1';
  const singleStoreOnly = p.storeCount === 1;
  const primaryStore = STORE_LIST.find(s => s.chain.toLowerCase() === p.brand.toLowerCase()) || STORE_LIST[0];

  return `
  <div style="position:relative;">
    <div class="product-hero" style="${isImg ? '' : `background:${getProductGradient(p.imgType)};`}">
      ${isImg
        ? `<img src="images/black_dress.png" alt="${p.name}" class="product-hero-img" onerror="this.style.display='none'">`
        : `<div style="display:flex;align-items:center;justify-content:center;height:100%;">
             <span style="font-size:100px;">${getProductEmoji(p.imgType)}</span>
           </div>`
      }
      <div class="product-hero-gradient"></div>
      <!-- Overlay header -->
      <header class="app-header transparent" style="z-index:5;">
        <div style="display:flex;align-items:center;gap:8px;">
          <button class="icon-btn header-back" 
                  style="background:rgba(255,255,255,0.9);backdrop-filter:blur(8px);"
                  onclick="goBack()" aria-label="Go back" id="back-btn-details">
            ${icons.back}
          </button>
        </div>
        <div class="header-actions">
          <button class="hero-fav-btn${p.isFav ? ' active' : ''}" 
                  id="hero-fav-btn"
                  onclick="toggleFav(event, '${p.id}')" 
                  aria-label="${p.isFav ? 'Remove from favorites' : 'Save to favorites'}">
            ${p.isFav ? icons.heartFilled : icons.heart}
          </button>
        </div>
      </header>
    </div>
  </div>

  <div class="screen-content">
    <!-- Product Info -->
    <div class="product-info-block">
      <div class="product-brand-line">${p.brand}</div>
      <h1 class="product-title">${p.name}</h1>
      <div class="product-price-main">$${p.price}</div>
      <p class="product-description" id="product-desc">
        ${p.description.slice(0, 100)}...
        <button class="read-more-btn" onclick="expandDesc()" id="read-more-btn">Read more</button>
      </p>
    </div>

    <div style="height:1px;background:var(--ink-100);margin:0 20px;"></div>

    <!-- Color Selection -->
    <div class="filter-group">
      <p class="filter-label">Color</p>
      <div class="color-selector" role="group" aria-label="Select color">
        ${p.colors.map((c, i) => `
          <button 
            class="color-swatch${state.selectedColor === c ? ' selected' : ''}"
            style="background:${c};"
            onclick="selectColor('${c}')"
            aria-label="Color ${c}" aria-pressed="${state.selectedColor === c}"
            id="color-${i}">
          </button>
        `).join('')}
      </div>
    </div>

    <!-- Size Selection -->
    <div class="filter-group">
      <p class="filter-label">Size <span style="color:var(--save-red);">*</span></p>
      <div class="size-selector" role="group" aria-label="Select size">
        ${p.sizes.map(s => `
          <button 
            class="size-opt${state.selectedSize === s ? ' selected' : ''}"
            onclick="selectSize('${s}')"
            aria-label="Size ${s}" aria-pressed="${state.selectedSize === s}"
            id="size-opt-${s}">
            ${s}
          </button>
        `).join('')}
      </div>
      ${!state.selectedSize ? `
        <p style="font-size:12px;color:var(--ink-300);margin-top:8px;" id="size-hint">
          Select your size to check store availability
        </p>
      ` : ''}
    </div>

    <!-- Availability Block -->
    <div class="availability-block" id="avail-block">
      <div class="avail-row">
        <span class="avail-label">${icons.store} Availability</span>
        <span class="avail-value" style="color:var(--success);">
          ${singleStoreOnly ? 'Available in 1 store' : `${p.storeCount} stores within 2 km`}
        </span>
      </div>
      ${state.selectedSize ? `
      <div class="avail-row">
        <span class="avail-label">📐 Size ${state.selectedSize}</span>
        <span class="avail-value">Available at ${Math.min(p.storeCount, 2)} stores</span>
      </div>` : ''}
      ${singleStoreOnly ? `
      <div class="single-store-preview">
        <p class="single-store-title">Store details</p>
        <div class="single-store-name">${primaryStore.name}</div>
        <div class="single-store-address">${primaryStore.address}</div>
        <div class="single-store-meta">
          <span>${icons.location} ${primaryStore.distance} away</span>
          <span>${primaryStore.open ? '● Open now' : '✕ Closed'}</span>
        </div>
      </div>
      ` : `
      <div class="avail-row">
        <span class="avail-label">${icons.location} Closest store</span>
        <span class="avail-value">${p.nearestDist} away</span>
      </div>`}
      <p class="avail-updated">Updated 12 min ago</p>
    </div>

    <div class="gap-spacer"></div>
  </div>

  <div class="bottom-bar">
    <button 
      class="btn btn-primary${!state.selectedSize ? ' disabled' : ''}"
      id="choose-store-btn"
      onclick="${state.selectedSize ? (singleStoreOnly ? "reserveSingleStore()" : "navigate('chooseStore')") : 'showSizeRequired()'}"
      ${!state.selectedSize ? 'aria-disabled="true"' : ''}
      aria-label="Choose store to reserve">
      ${icons.store}
      ${singleStoreOnly ? 'Reserve at this store' : 'Choose store to reserve'}
    </button>
    <button class="btn btn-ghost btn-sm" onclick="toggleFav(event, '${p.id}')" id="save-fav-btn" aria-label="Save to favorites">
      ${icons.heart}
      ${p.isFav ? 'Saved to favorites' : 'Save to favorites'}
    </button>
  </div>`;
}

// ── SCREEN: CHOOSE STORE ───────────────────────────────────────────────────────

function renderChooseStore() {
  const p = state.selectedProduct;
  const selectedStore = state.selectedStore;
  const hasSelected = !!selectedStore;

  return `
  ${headerHTML(true)}
  <div class="screen-content">
    <div class="section-header">
      <h1 class="section-title">Choose a store to reserve your item</h1>
      <p class="section-subtitle">
        ${p ? `${p.name} · Size ${state.selectedSize}` : ''}
        ${p && state.selectedSize ? ` is available in the stores below` : ''}
      </p>
    </div>

    <div style="padding:0 20px;display:flex;flex-direction:column;gap:12px;" role="list" aria-label="Available stores">
      ${STORE_LIST.map(store => renderStoreCard(store)).join('')}
    </div>

    <div class="gap-spacer"></div>
  </div>

  <div class="bottom-bar">
    <button 
      class="btn btn-primary${!hasSelected ? ' disabled' : ''}"
      id="send-reservation-btn"
      onclick="${hasSelected ? 'sendReservationRequest()' : 'showStoreRequired()'}"
      ${!hasSelected ? 'aria-disabled="true"' : ''}
      aria-label="${hasSelected ? `Send reservation request to ${selectedStore.name}` : 'Select a store to reserve'}">
      ${icons.store}
      ${hasSelected ? `Reserve at ${selectedStore.name}` : 'Select a store to continue'}
    </button>
  </div>`;
}

function renderStoreCard(store) {
  const isSelected = state.selectedStore && state.selectedStore.id === store.id;
  const isUnavailable = !store.open && store.stock === 'unavailable';
  const stockClass = store.stock === 'in_stock' ? 'badge-in-stock' : 'badge-low-stock';
  const stockText = store.stock === 'in_stock' ? 'In stock' : 'Low stock';

  return `
  <div class="store-card${isSelected ? ' selected' : ''}${isUnavailable ? ' unavailable' : ''}"
       id="store-card-${store.id}"
       onclick="${isUnavailable ? '' : `selectStore('${store.id}')`}"
       role="listitem"
       aria-label="${store.name}, ${store.distance} away${isSelected ? ', selected' : ''}"
       aria-selected="${isSelected}">
    
    <div class="selected-indicator" aria-hidden="true">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3">
        <path d="m4.5 12.75 6 6 9-13.5"/>
      </svg>
    </div>

    <div class="store-card-header">
      <div class="store-card-info">
        <div class="store-card-name">${store.name}</div>
        <div class="store-card-address">${store.address}</div>
      </div>
      <div class="store-card-right">
        <div class="store-card-distance">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--save-red)" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          ${store.distance}
        </div>
        <span class="badge ${stockClass}">${stockText}</span>
      </div>
    </div>

    <div class="store-card-footer">
      <div>
        <span class="badge${store.open ? ' badge-confirmed' : ' badge-rejected'}" style="font-size:11px;">
          ${store.open ? '● Open' : '✕ Closed'}
        </span>
        <span class="store-card-hours" style="margin-left:8px;">${store.hours}</span>
      </div>
      <div style="font-size:12px;color:var(--ink-400);">
        Sizes: ${store.sizesAvailable.join(', ')}
      </div>
    </div>
  </div>`;
}

// ── SCREEN: PENDING ───────────────────────────────────────────────────────────

function renderPending() {
  const store = state.selectedStore;
  const p = state.selectedProduct;

  return `
  ${headerHTML(false)}
  <div class="screen-content">
    <div class="status-hero animate-in">
      <div class="status-icon-wrap pending pulsing-ring">
        <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" stroke-width="1.8">
          <circle cx="12" cy="12" r="10"/>
          <path d="M12 6v6l4 2"/>
        </svg>
      </div>
      <h1 class="status-title">Reservation request sent</h1>
      <p class="status-subtitle">We've sent your request to <strong>${store?.name || 'the store'}</strong>. We'll update you as soon as the store responds.</p>
    </div>

    <div class="reservation-card animate-in animate-in-delay-1">
      <div class="reservation-card-row">
        <div class="reservation-field">
          <div class="reservation-field-label">Product</div>
          <div class="reservation-field-value">${p?.name || '—'}</div>
        </div>
        <div class="reservation-field" style="text-align:right;">
          <div class="reservation-field-label">Size</div>
          <div class="reservation-field-value">${state.selectedSize || '—'}</div>
        </div>
      </div>
      <div class="divider"></div>
      <div class="reservation-card-row">
        <div class="reservation-field">
          <div class="reservation-field-label">Store</div>
          <div class="reservation-field-value">${store?.name || '—'}</div>
        </div>
        <div class="reservation-field" style="text-align:right;">
          <div class="reservation-field-label">Distance</div>
          <div class="reservation-field-value">${store?.distance || '—'}</div>
        </div>
      </div>
      <div class="divider"></div>
      <div style="text-align:center;">
        <span class="badge badge-pending">Pending confirmation</span>
      </div>
    </div>

    <p style="text-align:center;font-size:13px;color:var(--ink-300);padding:20px;" class="animate-in animate-in-delay-2">
      Typical response time: 2–5 minutes
    </p>

    <div class="gap-spacer"></div>
  </div>

  <div class="bottom-bar animate-in animate-in-delay-3">
    <button class="btn btn-primary" id="view-status-btn" onclick="confirmReservation()" aria-label="Simulate store confirmation">
      ${icons.check}
      Simulate: Store confirms
    </button>
    <button class="btn btn-ghost btn-sm" id="continue-browse-btn" onclick="navigate('results')" aria-label="Continue browsing">
      Continue browsing
    </button>
  </div>`;
}

// ── SCREEN: CONFIRMED ─────────────────────────────────────────────────────────

function renderConfirmed() {
  const store = state.selectedStore;
  const p = state.selectedProduct;
  const expiryTime = state.reservationExpiry || getExpiryTime();

  return `
  ${headerHTML(false)}
  <div class="screen-content">
    <div class="status-hero animate-in">
      <div class="status-icon-wrap confirmed">
        <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#16A34A" stroke-width="2.2">
          <path stroke-linecap="round" stroke-linejoin="round" 
                stroke-dasharray="50" stroke-dashoffset="0"
                style="animation: checkmark 0.5s 0.3s ease both;"
                d="m4.5 12.75 6 6 9-13.5"/>
        </svg>
      </div>
      <h1 class="status-title">Reservation confirmed</h1>
      <p class="status-subtitle">Your item is being held at the store.</p>
      <div class="status-highlight">Held for you until ${expiryTime}</div>
    </div>

    <!-- Countdown -->
    <div class="countdown-wrap animate-in animate-in-delay-1" id="countdown-wrap">
      <svg class="countdown-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
        <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
      </svg>
      <div>
        <div class="countdown-text" id="countdown-display" aria-live="polite">59:00 remaining</div>
        <div class="countdown-label">Reservation expires at ${expiryTime}</div>
      </div>
    </div>

    <!-- Reservation Details -->
    <div class="reservation-card animate-in animate-in-delay-2" style="margin-top:16px;">
      <div class="reservation-card-row">
        <div class="reservation-field">
          <div class="reservation-field-label">Store</div>
          <div class="reservation-field-value">${store?.name || '—'}</div>
        </div>
        <div class="reservation-field" style="text-align:right;">
          <div class="reservation-field-label">Distance</div>
          <div class="reservation-field-value">${store?.distance || '—'}</div>
        </div>
      </div>
      <div class="divider"></div>
      <div style="font-size:13px;color:var(--ink-500);">${store?.address || ''}</div>
      <div class="divider"></div>
      <div class="reservation-card-row">
        <div class="reservation-field">
          <div class="reservation-field-label">Item</div>
          <div class="reservation-field-value">${p?.name || '—'}</div>
        </div>
        <div class="reservation-field" style="text-align:right;">
          <div class="reservation-field-label">Size</div>
          <div class="reservation-field-value">${state.selectedSize || '—'}</div>
        </div>
      </div>
    </div>

    <div class="gap-spacer"></div>
  </div>

  <div class="bottom-bar animate-in">
    <button class="btn btn-primary" id="navigate-store-btn" onclick="navigate('pickup')" aria-label="View pickup details">
      ${icons.navigate}
      Navigate to store
    </button>
    <button class="btn btn-secondary btn-sm" id="pickup-code-btn" onclick="navigate('pickup')" aria-label="View pickup code">
      View pickup details
    </button>
  </div>`;
}

// ── SCREEN: PICKUP DETAILS ────────────────────────────────────────────────────

function renderPickup() {
  const store = state.selectedStore;
  const code = state.pickupCode || 'R-4872';
  const expiryTime = state.reservationExpiry || getExpiryTime();

  return `
  ${headerHTML(true)}
  <div class="screen-content">
    <!-- Status header -->
    <div style="padding:20px 20px 0;display:flex;align-items:center;justify-content:space-between;">
      <h1 class="section-title">Pickup details</h1>
      <span class="badge badge-confirmed">✓ Confirmed</span>
    </div>

    <!-- Store info -->
    <div class="reservation-card" style="margin:16px 20px 0;gap:0;">
      <div class="info-row" style="padding:0 0 16px;">
        <div class="info-row-icon" style="background:var(--success-light);color:var(--success);">
          ${icons.store}
        </div>
        <div class="info-row-content">
          <div class="info-row-label">Store</div>
          <div class="info-row-value">${store?.name || 'Azrieli Mall'}</div>
          <div style="font-size:13px;color:var(--ink-400);margin-top:2px;">${store?.address || '1 Azrieli Center, Tel Aviv'}</div>
        </div>
      </div>
      <div style="height:1px;background:var(--ink-100);"></div>
      <div class="info-row" style="padding:16px 0 0;">
        <div class="info-row-icon" style="background:var(--warning-light);color:var(--warning);">
          ${icons.clock}
        </div>
        <div class="info-row-content">
          <div class="info-row-label">Reserved until</div>
          <div class="info-row-value">${expiryTime} today</div>
        </div>
      </div>
    </div>

    <!-- Pickup Code -->
    <div class="pickup-code-block animate-in" style="margin-top:20px;" id="pickup-code-block">
      <p class="pickup-code-label">Your pickup code</p>
      <div class="pickup-code-value" id="pickup-code-display" aria-label="Pickup code: ${code}">
        ${code}
      </div>
      <div class="barcode-mock" aria-hidden="true" id="barcode-display">
        ${generateBarcodeBars()}
      </div>
      <p class="pickup-code-hint">Show this code to a store associate to collect your item</p>
      <button class="btn btn-secondary btn-sm" style="width:auto;padding:8px 20px;" onclick="copyCode('${code}')" id="copy-code-btn" aria-label="Copy pickup code">
        ${icons.copy} Copy code
      </button>
    </div>

    <!-- Offers -->
    <div style="padding:20px 20px 8px;border-top:1px solid var(--ink-100);margin-top:20px;">
      <p style="font-size:16px;font-weight:700;color:var(--ink-900);margin-bottom:4px;">Special offers in this store</p>
      <p style="font-size:13px;color:var(--ink-400);">Available for pickup visitors</p>
    </div>
    <div style="padding:0 20px;display:flex;flex-direction:column;gap:10px;" role="list" aria-label="Store offers">
      ${OFFERS.map(o => renderOfferCard(o)).join('')}
    </div>

    <div class="gap-spacer"></div>
  </div>

  <div class="bottom-bar">
    <button class="btn btn-primary" id="navigate-btn-pickup" onclick="showToast('Opening maps navigation…')" aria-label="Navigate to store">
      ${icons.navigate}
      Navigate to store
    </button>
  </div>`;
}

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

// ── SCREEN: REJECTED ──────────────────────────────────────────────────────────

function renderRejected() {
  const store = state.selectedStore;
  return `
  ${headerHTML(false)}
  <div class="screen-content">
    <div class="status-hero animate-in">
      <div class="status-icon-wrap rejected">
        <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#DC2626" stroke-width="1.8">
          <circle cx="12" cy="12" r="10"/>
          <path d="m15 9-6 6M9 9l6 6"/>
        </svg>
      </div>
      <h1 class="status-title">Reservation not confirmed</h1>
      <p class="status-subtitle">
        We couldn't reserve this item at <strong>${store?.name || 'the store'}</strong>. It may no longer be available in your selected size.
      </p>
    </div>

    <div style="padding:0 20px;display:flex;flex-direction:column;gap:12px;" class="animate-in animate-in-delay-1">
      <p style="font-weight:700;font-size:16px;color:var(--ink-900);">Try another option</p>
      ${STORE_LIST.filter(s => s.id !== (state.selectedStore?.id)).slice(0, 2).map(store => renderStoreCard(store)).join('')}
    </div>

    <div class="gap-spacer"></div>
  </div>

  <div class="bottom-bar animate-in">
    <div class="bottom-bar-row">
      <button class="btn btn-primary" id="try-store-btn" onclick="navigate('chooseStore')" aria-label="Try another nearby store">
        Try another store
      </button>
      <button class="btn btn-secondary" id="see-similar-btn" onclick="navigate('results')" aria-label="See similar items">
        See similar
      </button>
    </div>
  </div>`;
}

// ── SCREEN: EXPIRED ───────────────────────────────────────────────────────────

function renderExpired() {
  return `
  ${headerHTML(false)}
  <div class="screen-content">
    <div class="status-hero animate-in">
      <div class="status-icon-wrap expired">
        <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#71717A" stroke-width="1.8">
          <circle cx="12" cy="12" r="10"/>
          <path d="M12 6v6l4 2"/>
        </svg>
      </div>
      <h1 class="status-title">Reservation expired</h1>
      <p class="status-subtitle">Your reservation at <strong>${state.selectedStore?.name || 'the store'}</strong> has expired. The item may still be available — check nearby stores.</p>
    </div>

    <div class="reservation-card animate-in animate-in-delay-1">
      <div class="reservation-card-row">
        <div class="reservation-field">
          <div class="reservation-field-label">Item</div>
          <div class="reservation-field-value">${state.selectedProduct?.name || '—'}</div>
        </div>
        <div class="reservation-field" style="text-align:right;">
          <div class="reservation-field-label">Status</div>
          <div class="reservation-field-value"><span class="badge badge-expired">Expired</span></div>
        </div>
      </div>
    </div>

    <div class="gap-spacer"></div>
  </div>

  <div class="bottom-bar animate-in">
    <button class="btn btn-primary" id="search-again-btn" onclick="resetAndSearch()" aria-label="Search again">
      ${icons.search}
      Search again
    </button>
    <button class="btn btn-ghost btn-sm" id="check-alternatives-btn" onclick="navigate('results')" aria-label="Check nearby alternatives">
      Check nearby alternatives
    </button>
  </div>`;
}

// ── SCREEN: NO RESULTS ────────────────────────────────────────────────────────

function renderNoResults() {
  return `
  ${headerHTML(true)}
  <div class="screen-content">
    <div class="empty-state animate-in">
      <div class="empty-state-icon">🔍</div>
      <h1 class="empty-state-title">No matching items found nearby</h1>
      <p class="empty-state-subtitle">We couldn't find "${state.searchQuery || 'your search'}" within ${state.radiusKm} km. Try expanding your search or adjusting your filters.</p>
      <div class="empty-state-actions">
        <button class="btn btn-primary" id="expand-radius-btn" onclick="expandRadius()" aria-label="Expand search radius">
          Expand search radius
        </button>
        <button class="btn btn-secondary" id="see-similar-empty-btn" onclick="navigate('results')" aria-label="See similar items">
          See similar items
        </button>
        <button class="btn btn-ghost btn-sm" id="change-filters-btn" onclick="navigate('search')" aria-label="Change filters">
          Change filters
        </button>
      </div>
    </div>
  </div>`;
}

// ── SCREEN: SIGN UP ───────────────────────────────────────────────────────────

function renderSignup() {
  const draft = state.signupDraft;
  const step = state.signupStep;
  const isEditMode = state.isRegistered && !state.pendingSaveProductId;
  const ageOptions = [
    { label: '13-17', value: 16 },
    { label: '18-24', value: 22 },
    { label: '25-34', value: 29 },
    { label: '35-44', value: 39 },
    { label: '45+', value: 48 },
  ];

  return `
  ${headerHTML(true)}
  <div class="screen-content signup-screen" style="background:linear-gradient(180deg,#FFFFFF 0%,#FAFAFB 100%);padding:0 20px 20px;">
    <div class="signup-hero" style="padding:24px 0 18px;background:radial-gradient(circle at 88% 0%, rgba(232,40,26,.14), transparent 38%);">
      <div class="signup-hero-badge" style="display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;background:rgba(232,40,26,.08);color:#E8281A;font-size:12px;font-weight:800;letter-spacing:.2px;margin-bottom:14px;">✨ Save Club</div>
      <h1 class="section-title" style="font-size:28px;line-height:1.05;font-weight:850;letter-spacing:-.9px;margin:0 0 8px;color:#0D0D0F;">${isEditMode ? 'Edit your profile' : 'Create your account'}</h1>
      <p class="section-subtitle" style="font-size:14px;line-height:1.45;color:#71717A;margin:0;max-width:310px;">
        ${isEditMode ? 'Update your saved profile details.' : (step === 1 ? 'We will save your favorites across devices.' : 'Just two quick picks and you are done.')}
      </p>
      <div class="signup-progress" style="display:flex;align-items:center;gap:8px;margin-top:18px;margin-bottom:8px;">
        <span class="signup-progress-dot${step === 1 ? ' active' : ' done'}" style="width:10px;height:10px;border-radius:50%;background:#E8281A;box-shadow:${step === 1 ? '0 0 0 5px rgba(232,40,26,.10)' : 'none'};"></span>
        <span class="signup-progress-line${step === 2 ? ' active' : ''}" style="height:3px;flex:1;border-radius:999px;background:${step === 2 ? 'linear-gradient(90deg,#E8281A,#FF4B3A)' : '#E4E4E7'};"></span>
        <span class="signup-progress-dot${step === 2 ? ' active' : ''}" style="width:10px;height:10px;border-radius:50%;background:${step === 2 ? '#E8281A' : '#D4D4D8'};box-shadow:${step === 2 ? '0 0 0 5px rgba(232,40,26,.10)' : 'none'};"></span>
      </div>
      <p class="signup-step-label" style="font-size:12px;font-weight:800;letter-spacing:.2px;color:#71717A;margin:0;">${step === 1 ? 'Step 1 of 2 · Contact' : 'Step 2 of 2 · Personalize'}</p>
    </div>

    ${step === 1 ? `
    <div class="signup-cards-wrap signup-step-panel" style="background:#fff;border:1px solid #E4E4E7;border-radius:24px;padding:14px;box-shadow:0 18px 45px rgba(15,23,42,0.09);display:flex;flex-direction:column;gap:10px;animation:signupStepIn 320ms cubic-bezier(.22,1,.36,1);">
      <div class="signup-input-card" style="background:linear-gradient(180deg,#FFF 0%,#FCFCFD 100%);border:1px solid #E4E4E7;border-radius:14px;padding:12px;box-shadow:0 4px 14px rgba(15,23,42,0.04);">
        <label class="signup-card-label" for="signup-email" style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.6px;color:#71717A;margin-bottom:6px;">Email</label>
        <input type="email" id="signup-email" class="signup-card-input" style="width:100%;border:none;outline:none;background:transparent;font-size:17px;font-weight:600;color:#0D0D0F;" value="${draft.email}" oninput="setSignupField('email', this.value)" placeholder="name@example.com" aria-label="Email">
      </div>
      <div class="signup-input-card" style="background:linear-gradient(180deg,#FFF 0%,#FCFCFD 100%);border:1px solid #E4E4E7;border-radius:14px;padding:12px;box-shadow:0 4px 14px rgba(15,23,42,0.04);">
        <label class="signup-card-label" for="signup-phone" style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.6px;color:#71717A;margin-bottom:6px;">Phone</label>
        <input type="tel" id="signup-phone" class="signup-card-input" style="width:100%;border:none;outline:none;background:transparent;font-size:17px;font-weight:600;color:#0D0D0F;" value="${draft.phone}" oninput="setSignupField('phone', this.value)" placeholder="+972-50-1234567" aria-label="Phone">
      </div>
      <div class="signup-input-card" style="background:linear-gradient(180deg,#FFF 0%,#FCFCFD 100%);border:1px solid #E4E4E7;border-radius:14px;padding:12px;box-shadow:0 4px 14px rgba(15,23,42,0.04);">
        <label class="signup-card-label" for="signup-password" style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.6px;color:#71717A;margin-bottom:6px;">Password</label>
        <input type="password" id="signup-password" class="signup-card-input" style="width:100%;border:none;outline:none;background:transparent;font-size:17px;font-weight:600;color:#0D0D0F;" value="${draft.password}" oninput="setSignupField('password', this.value)" placeholder="At least 6 characters" aria-label="Password">
      </div>
      <p class="signup-footnote" style="font-size:12px;color:#71717A;text-align:center;margin:6px 4px 0;">Your details stay private and are never shared.</p>
    </div>
    ` : `
    <div class="signup-cards-wrap signup-step-panel" style="background:#fff;border:1px solid #E4E4E7;border-radius:24px;padding:14px;box-shadow:0 18px 45px rgba(15,23,42,0.09);display:flex;flex-direction:column;gap:12px;animation:signupStepIn 320ms cubic-bezier(.22,1,.36,1);">
      <div class="signup-select-card" style="background:linear-gradient(180deg,#FFF 0%,#FCFCFD 100%);border:1px solid #E4E4E7;border-radius:14px;padding:12px;box-shadow:0 4px 14px rgba(15,23,42,0.04);">
        <p class="signup-card-title" style="font-size:13px;font-weight:800;color:#27272D;margin:0 0 10px;">Gender</p>
        <div class="signup-chip-row" style="display:flex;flex-wrap:wrap;gap:8px;">
          ${['Female', 'Male', 'Non-binary', 'Prefer not to say'].map(g => `
            <button class="signup-chip${draft.gender === g ? ' selected' : ''}" style="border:1.5px solid ${draft.gender === g ? '#E8281A' : '#D4D4D8'};background:${draft.gender === g ? '#E8281A' : '#fff'};color:${draft.gender === g ? '#fff' : '#27272D'};border-radius:999px;padding:10px 13px;font-size:12px;font-weight:700;box-shadow:${draft.gender === g ? '0 6px 16px rgba(232,40,26,.28)' : 'none'};transform:${draft.gender === g ? 'translateY(-1px)' : 'none'};" onclick="setSignupField('gender', '${g}')" aria-pressed="${draft.gender === g}">
              ${g}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="signup-select-card" style="background:linear-gradient(180deg,#FFF 0%,#FCFCFD 100%);border:1px solid #E4E4E7;border-radius:14px;padding:12px;box-shadow:0 4px 14px rgba(15,23,42,0.04);">
        <p class="signup-card-title" style="font-size:13px;font-weight:800;color:#27272D;margin:0 0 10px;">Age</p>
        <div class="signup-chip-row" style="display:flex;flex-wrap:wrap;gap:8px;">
          ${ageOptions.map(a => `
            <button class="signup-chip${Number(draft.age) === a.value ? ' selected' : ''}" style="border:1.5px solid ${Number(draft.age) === a.value ? '#E8281A' : '#D4D4D8'};background:${Number(draft.age) === a.value ? '#E8281A' : '#fff'};color:${Number(draft.age) === a.value ? '#fff' : '#27272D'};border-radius:999px;padding:10px 13px;font-size:12px;font-weight:700;box-shadow:${Number(draft.age) === a.value ? '0 6px 16px rgba(232,40,26,.28)' : 'none'};transform:${Number(draft.age) === a.value ? 'translateY(-1px)' : 'none'};" onclick="setSignupField('age', '${a.value}')" aria-pressed="${Number(draft.age) === a.value}">
              ${a.label}
            </button>
          `).join('')}
        </div>
      </div>
      <p class="signup-footnote" style="font-size:12px;color:#71717A;text-align:center;margin:4px 4px 0;">You can change these preferences later in profile settings.</p>
    </div>
    `}

      <p id="signup-error" style="display:none;color:var(--save-red);font-size:13px;margin:8px 20px 0;" role="alert"></p>

    <div class="gap-spacer"></div>
  </div>

  <div class="bottom-bar">
    ${step === 1 ? `
    <button class="btn btn-primary" id="signup-next-btn" onclick="goSignupStep2()" aria-label="Continue to profile details">
      Continue
    </button>` : `
    <button class="btn btn-primary" id="signup-submit-btn" onclick="submitSignup()" aria-label="${isEditMode ? 'Save profile' : 'Complete registration'}">
      ${isEditMode ? 'Save profile' : 'Complete registration'}
    </button>
    <button class="btn btn-ghost btn-sm" onclick="setSignupStep(1)" aria-label="Back to contact details">
      Back to details
    </button>
    `}
  </div>`;
}

// ── SCREEN: LOCATION DENIED ───────────────────────────────────────────────────

function renderLocationDenied() {
  return `
  ${headerHTML(false)}
  <div class="screen-content">
    <div class="status-hero animate-in">
      <div class="status-icon-wrap" style="background:var(--ink-100);">
        <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="var(--ink-500)" stroke-width="1.8">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
          <circle cx="12" cy="10" r="3"/>
          <path d="m2 2 20 20" stroke-width="2"/>
        </svg>
      </div>
      <h1 class="status-title">Location access needed</h1>
      <p class="status-subtitle">To find items near you, Save needs access to your location. Your location is only used to show relevant nearby stores.</p>
    </div>

    <div style="padding:0 20px;" class="animate-in animate-in-delay-1">
      <div style="background:var(--ink-50);border-radius:var(--radius-lg);padding:20px;display:flex;flex-direction:column;gap:12px;">
        ${['Find items within walking distance', 'See accurate store distances', 'Get directions to your chosen store'].map(b => `
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="width:32px;height:32px;border-radius:50%;background:var(--success-light);display:flex;align-items:center;justify-content:center;color:var(--success);flex-shrink:0;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m4.5 12.75 6 6 9-13.5"/></svg>
            </div>
            <span style="font-size:14px;color:var(--ink-700);">${b}</span>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="gap-spacer"></div>
  </div>

  <div class="bottom-bar animate-in">
    <button class="btn btn-primary" id="enable-location-btn" onclick="enableLocation()" aria-label="Enable location">
      ${icons.location}
      Enable location
    </button>
    <button class="btn btn-ghost btn-sm" id="search-by-city-btn" onclick="navigate('search')" aria-label="Search by city instead">
      Search by city instead
    </button>
  </div>`;
}

// ── SCREEN REGISTRY ───────────────────────────────────────────────────────────

const SCREENS = {
  search: renderSearch,
  results: renderResults,
  favorites: renderFavorites,
  signup: renderSignup,
  productDetails: renderProductDetails,
  chooseStore: renderChooseStore,
  pending: renderPending,
  confirmed: renderConfirmed,
  pickup: renderPickup,
  rejected: renderRejected,
  expired: renderExpired,
  noResults: renderNoResults,
  locationDenied: renderLocationDenied,
};

const SCREEN_LABELS = {
  search: '🔍 Search',
  results: '📋 Results',
  favorites: '♡ Saved',
  signup: '📝 Sign Up',
  productDetails: '👗 Product',
  chooseStore: '🏪 Store',
  pending: '⏳ Pending',
  confirmed: '✅ Confirmed',
  pickup: '📋 Pickup',
  rejected: '❌ Rejected',
  expired: '⌛ Expired',
  noResults: '🚫 No Results',
  locationDenied: '📍 No Location',
};

// ── RENDER ENGINE ─────────────────────────────────────────────────────────────

function renderCurrentScreen(isBack = false) {
  const renderFn = SCREENS[state.currentScreen];
  if (!renderFn) return;

  const sameScreenNodes = [...phoneFrame.querySelectorAll(`.screen[data-screen="${state.currentScreen}"]`)];
  const latestSameScreen = sameScreenNodes[sameScreenNodes.length - 1];

  // Re-render content in place when staying on the same screen.
  // This avoids transition animations for local UI changes (filters, selections, etc).
  if (latestSameScreen && !isBack) {
    latestSameScreen.innerHTML = renderFn();
    // Keep only one instance of this screen to prevent stacked duplicates.
    sameScreenNodes.slice(0, -1).forEach(s => s.remove());
    return;
  }

  // Build new screen
  const screen = document.createElement('div');
  screen.className = 'screen';
  screen.setAttribute('data-screen', state.currentScreen);
  screen.innerHTML = renderFn();

  // Append to phone frame
  phoneFrame.appendChild(screen);

  // Remove all previous screens after animation
  const oldScreens = [...phoneFrame.querySelectorAll('.screen')].filter(s => s !== screen);
  oldScreens.forEach(s => {
    if (isBack) {
      s.classList.remove('active');
      s.classList.remove('prev');
    } else {
      s.classList.add('prev');
    }
    setTimeout(() => s.remove(), 420);
  });

  // Trigger active state
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      screen.classList.add('active');
    });
  });

  // Start countdown if on confirmed screen
  if (state.currentScreen === 'confirmed') {
    startCountdown();
  }
}

// ── NAVIGATION DEMO BAR ───────────────────────────────────────────────────────

function createNavDemoBar() {
  const container = document.createElement('div');
  container.className = 'nav-demo-container';
  
  const label = document.createElement('div');
  label.className = 'nav-demo-label';
  label.textContent = '— Demo: Navigate screens —';
  container.appendChild(label);
  
  const bar = document.createElement('div');
  bar.className = 'nav-demo-bar';
  bar.id = 'nav-demo-bar';
  bar.setAttribute('role', 'navigation');
  bar.setAttribute('aria-label', 'Screen navigation demo');
  
  Object.entries(SCREEN_LABELS).forEach(([key, label]) => {
    const btn = document.createElement('button');
    btn.className = 'nav-demo-btn';
    btn.id = `nav-${key}`;
    btn.textContent = label;
    btn.setAttribute('aria-label', `Go to ${label} screen`);
    btn.onclick = () => navigate(key);
    bar.appendChild(btn);
  });

  container.appendChild(bar);
  
  // Append AFTER phone frame in #app, not inside it
  app.appendChild(container);
}

function updateNavDemoBar() {
  document.querySelectorAll('.nav-demo-btn').forEach(btn => {
    btn.classList.toggle('active-screen', btn.id === `nav-${state.currentScreen}`);
  });
}

// ── ACTION HANDLERS ───────────────────────────────────────────────────────────

function toggleCategory(cat) {
  const idx = state.selectedCategories.indexOf(cat);
  if (idx > -1) {
    state.selectedCategories.splice(idx, 1);
  } else {
    state.selectedCategories = [cat]; // Single category selection
  }
  renderCurrentScreen();
}

function selectGender(g) {
  state.selectedGender = state.selectedGender === g ? '' : g;
  renderCurrentScreen();
}

function toggleSize(s) {
  const idx = state.selectedSizes.indexOf(s);
  if (idx > -1) {
    state.selectedSizes.splice(idx, 1);
  } else {
    state.selectedSizes.push(s);
  }
  renderCurrentScreen();
}

function selectRadius(r) {
  state.radiusKm = r;
  renderCurrentScreen();
}

function setSearch(q) {
  state.searchQuery = q;
  renderCurrentScreen();
  setTimeout(() => {
    const inp = document.getElementById('search-query-input');
    if (inp) inp.value = q;
  }, 50);
}

function submitSearch() {
  // Read current input value
  const inp = document.getElementById('search-query-input');
  if (inp) state.searchQuery = inp.value.trim();
  
  const priceMin = document.getElementById('price-min');
  const priceMax = document.getElementById('price-max');
  if (priceMin) state.priceMin = priceMin.value;
  if (priceMax) state.priceMax = priceMax.value;

  if (!state.searchQuery && state.selectedCategories.length === 0) {
    const msg = document.getElementById('search-validation-msg');
    if (msg) {
      msg.style.display = 'block';
      setTimeout(() => msg && (msg.style.display = 'none'), 3000);
    }
    return;
  }

  // Show loading state
  const btn = document.getElementById('search-submit-btn');
  if (btn) {
    btn.classList.add('btn-loading');
    btn.textContent = 'Searching...';
  }

  setTimeout(() => {
    navigate('results');
  }, 800);
}

function openProduct(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  state.selectedProduct = product;
  state.selectedSize = '';
  state.selectedColor = '';
  navigate('productDetails');
}

function selectSize(size) {
  state.selectedSize = size;
  renderCurrentScreen();
}

function selectColor(color) {
  state.selectedColor = color;
  renderCurrentScreen();
}

function toggleFav(event, productId) {
  if (event) event.stopPropagation();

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

function getUserMenuHtml() {
  const profile = state.userProfile;
  const savedProducts = PRODUCTS.filter(p => p.isFav);
  const initials = profile?.email ? profile.email.slice(0, 1).toUpperCase() : 'S';

  return `
  <div class="user-menu-overlay open" id="user-menu-overlay" onclick="closeUserMenu()" style="position:absolute;inset:0;z-index:999;background:rgba(13,13,15,.36);display:flex;align-items:flex-end;">
    <div class="user-menu-drawer" role="dialog" aria-modal="true" aria-label="User menu" onclick="event.stopPropagation()" style="width:100%;max-height:82%;overflow-y:auto;background:#fff;border-radius:28px 28px 0 0;padding:10px 20px calc(22px + var(--bottom-safe));box-shadow:0 -20px 60px rgba(0,0,0,.2);transform:translateY(0);">
      <div class="user-menu-handle"></div>
      <div class="user-menu-header">
        <div class="user-avatar">${initials}</div>
        <div class="user-menu-profile">
          <p class="user-menu-name">${profile?.email || 'Guest user'}</p>
          <p class="user-menu-meta">${profile ? `${profile.phone} · ${profile.gender}, ${profile.age}` : 'Create an account to save favorites'}</p>
        </div>
        <button class="icon-btn" onclick="closeUserMenu()" aria-label="Close menu">${icons.xmark}</button>
      </div>

      <div class="user-menu-actions">
        <button class="user-menu-action" onclick="openFavoritesFromMenu()" style="position:relative;z-index:2;">
          <span class="user-menu-action-icon">${icons.heart}</span>
          <span>
            <strong>Favorites</strong>
            <small>${savedProducts.length ? `${savedProducts.length} saved items` : 'No saved items yet'}</small>
          </span>
        </button>
        <button class="user-menu-action" onclick="openEditProfile()" style="position:relative;z-index:2;">
          <span class="user-menu-action-icon">${icons.menu}</span>
          <span>
            <strong>${profile ? 'Edit profile' : 'Create profile'}</strong>
            <small>Email, phone, password, gender and age</small>
          </span>
        </button>
      </div>

      <div class="user-menu-saved-preview">
        <div class="user-menu-section-title">What you saved</div>
        ${savedProducts.length ? savedProducts.slice(0, 3).map(p => `
          <button class="saved-preview-item" onclick="openSavedProductFromMenu('${p.id}')" style="position:relative;z-index:2;">
            <span class="saved-preview-thumb" style="background:${getProductGradient(p.imgType)};">${getProductEmoji(p.imgType)}</span>
            <span class="saved-preview-copy">
              <strong>${p.name}</strong>
              <small>${p.brand} · $${p.price}</small>
            </span>
          </button>
        `).join('') : `
          <div class="saved-preview-empty">
            <span>♡</span>
            <p>No saved items yet. Tap Save on products you like.</p>
          </div>
        `}
      </div>
    </div>
  </div>`;
}

function openUserMenu() {
  closeUserMenu();
  phoneFrame.insertAdjacentHTML('beforeend', getUserMenuHtml());
}

function closeUserMenu() {
  const overlay = document.getElementById('user-menu-overlay');
  if (!overlay) return;
  overlay.classList.remove('open');
  setTimeout(() => overlay.remove(), 180);
}

function openFavoritesFromMenu() {
  closeUserMenu();
  navigate('favorites');
}

function openSavedProductFromMenu(productId) {
  closeUserMenu();
  openProduct(productId);
}

function openEditProfile() {
  closeUserMenu();
  const profile = state.userProfile;
  state.authReturnScreen = state.currentScreen;
  state.pendingSaveProductId = null;
  state.signupStep = 1;
  state.signupDraft = {
    email: profile?.email || '',
    phone: profile?.phone || '',
    password: '',
    gender: profile?.gender || '',
    age: profile?.age ? String(profile.age) : '',
  };
  navigate('signup');
}

function submitSignup() {
  const errEl = document.getElementById('signup-error');
  const btn = document.getElementById('signup-submit-btn');
  const email = state.signupDraft.email.trim();
  const phone = state.signupDraft.phone.trim();
  const password = state.signupDraft.password;
  const gender = state.signupDraft.gender;
  const age = Number(state.signupDraft.age);

  let error = '';
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    error = 'Please enter a valid email address.';
  } else if (!phone || phone.length < 8) {
    error = 'Please enter a valid phone number.';
  } else if (!password || password.length < 6) {
    error = 'Password must include at least 6 characters.';
  } else if (!gender) {
    error = 'Please choose a gender.';
  } else if (!age || age < 13 || age > 120) {
    error = 'Please enter a valid age (13-120).';
  }

  if (error) {
    if (errEl) {
      errEl.textContent = error;
      errEl.style.display = 'block';
    }
    return;
  }

  if (errEl) errEl.style.display = 'none';
  if (btn) {
    btn.classList.add('btn-loading');
    btn.textContent = 'Creating account...';
  }

  const wasEditing = state.isRegistered && !state.pendingSaveProductId;
  state.userProfile = { email, phone, gender, age };
  state.isRegistered = true;
  state.signupStep = 1;
  state.signupDraft = { email: '', phone: '', password: '', gender: '', age: '' };

  const targetScreen = state.authReturnScreen || 'search';
  const pendingProductId = state.pendingSaveProductId;
  state.pendingSaveProductId = null;

  setTimeout(() => {
    navigate(targetScreen, false);
    showToast(wasEditing ? '✅ Profile updated' : '✅ Registration completed');
    if (pendingProductId) {
      applyFavoriteToggle(pendingProductId);
    }
  }, 450);
}

function setSignupField(field, value) {
  if (!state.signupDraft || !(field in state.signupDraft)) return;
  state.signupDraft[field] = value;
}

function setSignupStep(step) {
  state.signupStep = step === 2 ? 2 : 1;
  renderCurrentScreen();
}

function goSignupStep2() {
  const email = state.signupDraft.email.trim();
  const phone = state.signupDraft.phone.trim();
  const password = state.signupDraft.password;
  const errEl = document.getElementById('signup-error');
  let error = '';

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    error = 'Please enter a valid email address.';
  } else if (!phone || phone.length < 8) {
    error = 'Please enter a valid phone number.';
  } else if (!password || password.length < 6) {
    error = 'Password must include at least 6 characters.';
  }

  if (error) {
    if (errEl) {
      errEl.textContent = error;
      errEl.style.display = 'block';
    }
    return;
  }

  if (errEl) errEl.style.display = 'none';
  state.signupStep = 2;
  renderCurrentScreen();
}

function selectStore(storeId) {
  state.selectedStore = STORE_LIST.find(s => s.id === storeId);

  // Update all store cards visual state
  STORE_LIST.forEach(s => {
    const card = document.getElementById(`store-card-${s.id}`);
    if (card) {
      card.className = `store-card${s.id === storeId ? ' selected' : ''}${!s.open && s.stock === 'unavailable' ? ' unavailable' : ''}`;
      card.setAttribute('aria-selected', s.id === storeId);
    }
  });

  // Update CTA
  const cta = document.getElementById('send-reservation-btn');
  if (cta && state.selectedStore) {
    cta.className = 'btn btn-primary';
    cta.innerHTML = `${icons.store} Reserve at ${state.selectedStore.name}`;
    cta.removeAttribute('aria-disabled');
    cta.onclick = sendReservationRequest;
  }
}

function sendReservationRequest() {
  if (!state.selectedStore) {
    showToast('Please select a store first');
    return;
  }

  const btn = document.getElementById('send-reservation-btn');
  if (btn) {
    btn.classList.add('btn-loading');
    btn.textContent = 'Sending request...';
  }

  state.reservationStatus = 'request_sent';

  setTimeout(() => {
    navigate('pending');
  }, 1000);
}

function reserveSingleStore() {
  const p = state.selectedProduct;
  if (!p) return;
  state.selectedStore = STORE_LIST.find(s => s.chain.toLowerCase() === p.brand.toLowerCase()) || STORE_LIST[0];
  sendReservationRequest();
}

function confirmReservation() {
  state.reservationStatus = 'confirmed';
  state.reservationExpiry = getExpiryTime();
  state.pickupCode = 'R-' + Math.floor(1000 + Math.random() * 9000);
  navigate('confirmed');
}

function showSizeRequired() {
  showToast('Select your size first');
  const sizeSection = document.querySelector('.filter-group:nth-child(2)');
  if (sizeSection) {
    sizeSection.scrollIntoView({ behavior: 'smooth' });
  }
}

function showStoreRequired() {
  showToast('Select a store to continue');
}

function expandDesc() {
  const desc = document.getElementById('product-desc');
  const btn = document.getElementById('read-more-btn');
  if (desc && state.selectedProduct) {
    desc.innerHTML = state.selectedProduct.description;
    if (btn) btn.remove();
  }
}

function setSort(sortType) {
  document.querySelectorAll('.sort-opt').forEach(el => {
    el.classList.toggle('active', el.id === `sort-${sortType}`);
    el.setAttribute('aria-pressed', el.id === `sort-${sortType}`);
  });
  showToast(`Sorted by ${sortType}`);
}

function startVoiceSearch() {
  showToast('🎙️ Voice search activated');
}

function expandRadius() {
  state.radiusKm = Math.min(state.radiusKm + 5, 50);
  showToast(`Search radius expanded to ${state.radiusKm} km`);
  navigate('results');
}

function copyCode(code) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(code).then(() => {
      showToast('✅ Code copied to clipboard');
    });
  } else {
    showToast('✅ Code copied: ' + code);
  }
}

function enableLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      () => { showToast('📍 Location enabled!'); navigate('search'); },
      () => { showToast('❌ Could not enable location. Search by city instead.'); }
    );
  } else {
    showToast('Location not supported on this device');
  }
}

function openOffer(offerId) {
  showToast('Opening offer details...');
}

function resetAndSearch() {
  state.searchQuery = '';
  state.selectedCategories = [];
  state.selectedGender = '';
  state.selectedSizes = [];
  state.selectedSize = '';
  state.reservationStatus = 'not_started';
  navigate('search');
}

// ── UTILITIES ─────────────────────────────────────────────────────────────────

function getExpiryTime() {
  const now = new Date();
  now.setMinutes(now.getMinutes() + 60);
  return now.toTimeString().slice(0, 5);
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => toast.classList.remove('show'), 2800);
}

function generateBarcodeBars() {
  const widths = [1,2,1,1,3,1,2,1,1,2,3,1,1,2,1,1,2,1,3,1,1,2,1,1,3,2,1,1,2,1];
  const colors = [true,false,true,false,true,false,true,false,true,false,true,false,true,false,true,false,true,false,true,false,true,false,true,false,true,false,true,false,true,false];
  return widths.map((w, i) => `
    <div class="barcode-bar" style="width:${w * 3}px;height:${colors[i] ? '48px' : '32px'};background:${colors[i] ? 'var(--ink-900)' : 'var(--ink-100)'};"></div>
  `).join('');
}

let countdownInterval = null;

function startCountdown() {
  if (countdownInterval) clearInterval(countdownInterval);
  let secondsLeft = 3540; // 59 minutes

  function updateCountdown() {
    const display = document.getElementById('countdown-display');
    if (!display) {
      clearInterval(countdownInterval);
      return;
    }
    const m = Math.floor(secondsLeft / 60);
    const s = secondsLeft % 60;
    display.textContent = `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')} remaining`;
    
    if (secondsLeft < 600) {
      display.style.color = 'var(--save-red)';
    }
    if (secondsLeft <= 0) {
      clearInterval(countdownInterval);
      display.textContent = 'Reservation expired';
      // Auto-navigate to expired
      setTimeout(() => navigate('expired'), 1500);
    }
    secondsLeft--;
  }

  updateCountdown();
  countdownInterval = setInterval(updateCountdown, 1000);
}

function createProductPlaceholder(imgType) {
  const div = document.createElement('div');
  div.className = 'product-card-img-placeholder';
  div.style.background = getProductGradient(imgType);
  div.innerHTML = `<span style="font-size:48px;">${getProductEmoji(imgType)}</span>`;
  return div;
}

// Make createProductPlaceholder available globally
window.createProductPlaceholder = createProductPlaceholder;

// ── INIT ──────────────────────────────────────────────────────────────────────

function init() {
  createNavDemoBar();
  renderCurrentScreen();
  updateNavDemoBar();

  // Expose all global actions
  Object.assign(window, {
    navigate,
    goBack,
    toggleCategory,
    selectGender,
    toggleSize,
    selectRadius,
    setSearch,
    submitSearch,
    openProduct,
    selectSize,
    selectColor,
    toggleFav,
    selectStore,
    sendReservationRequest,
    reserveSingleStore,
    confirmReservation,
    showSizeRequired,
    showStoreRequired,
    expandDesc,
    setSort,
    startVoiceSearch,
    expandRadius,
    copyCode,
    enableLocation,
    openOffer,
    resetAndSearch,
    showToast,
    submitSignup,
    goSignupStep2,
    setSignupField,
    setSignupStep,
    openUserMenu,
    closeUserMenu,
    openFavoritesFromMenu,
    openSavedProductFromMenu,
    openEditProfile,
  });
}

document.addEventListener('DOMContentLoaded', init);
