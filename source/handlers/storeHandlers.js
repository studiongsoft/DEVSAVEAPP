/* ============================================
   HANDLERS – Store & Reservation
   ============================================ */

/**
 * Gate the reservation flow behind auth.
 * If the user is not registered, redirect to signup first.
 * After signup, the action ('chooseStore' | 'singleStore') will be resumed.
 * @param {'chooseStore'|'singleStore'} action
 */
function startReservationFlow(action) {
  if (isCsvProduct(state.selectedProduct)) {
    navigate('chooseStore');
    return;
  }

  if (!state.isRegistered) {
    state.pendingReservationAction = action;
    state.authReturnScreen = 'productDetails'; // return here if user cancels
    navigate('signup');
    return;
  }
  // Already registered – proceed immediately
  if (action === 'singleStore') {
    reserveSingleStore();
  } else {
    navigate('chooseStore');
  }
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
  if (isCsvProduct(state.selectedProduct)) {
    showToast('This item can only show nearby stores');
    navigate('chooseStore');
    return;
  }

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
  if (isCsvProduct(p)) {
    navigate('chooseStore');
    return;
  }
  state.selectedStore = STORE_LIST.find(s => s.chain.toLowerCase() === p.brand.toLowerCase()) || STORE_LIST[0];
  sendReservationRequest();
}

function confirmReservation() {
  state.reservationStatus = 'confirmed';
  state.reservationExpiry = getExpiryTime();
  state.pickupCode = 'R-' + Math.floor(1000 + Math.random() * 9000);
  navigate('confirmed');
}

function showStoreRequired() {
  showToast('Select a store to continue');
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
