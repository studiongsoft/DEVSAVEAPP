/* ============================================
   SAVE APP – Entry Point
   Wires all modules and initializes the app
   ============================================ */

'use strict';

function init() {
  createNavDemoBar();
  renderCurrentScreen();
  updateNavDemoBar();

  // Expose all global actions so inline HTML onclick handlers can reach them
  Object.assign(window, {
    navigate,
    goBack,
    // Search
    toggleCategory,
    selectGender,
    toggleSize,
    selectRadius,
    setSearch,
    submitSearch,
    setSort,
    expandRadius,
    // Product
    openProduct,
    selectSize,
    selectColor,
    toggleFav,
    expandDesc,
    showSizeRequired,
    // Store & Reservation
    selectStore,
    sendReservationRequest,
    reserveSingleStore,
    confirmReservation,
    showStoreRequired,
    copyCode,
    openOffer,
    resetAndSearch,
    // Auth
    openUserMenu,
    closeUserMenu,
    openFavoritesFromMenu,
    openLoginFromMenu,
    openLogoutFromMenu,
    openCreateUserFromMenu,
    openCreateUserFromLogin,
    openSavedProductFromMenu,
    openEditProfile,
    submitLogin,
    setLoginField,
    submitSignup,
    goSignupStep2,
    setSignupField,
    setSignupStep,
    // Utils
    startVoiceSearch,
    enableLocation,
    showToast,
  });
}

document.addEventListener('DOMContentLoaded', init);
