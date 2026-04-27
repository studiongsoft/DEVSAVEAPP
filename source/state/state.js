/* ============================================
   STATE – App State
   ============================================ */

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
  pendingReservationAction: null, // null | 'chooseStore' | 'singleStore'
  signupStep: 1,
  signupDraft: {
    email: '',
    phone: '',
    password: '',
    gender: '',
    age: '',
  },
  loginDraft: {
    email: '',
    password: '',
  },
};
