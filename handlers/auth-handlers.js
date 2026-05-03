/* ============================================
   HANDLERS – Auth / Signup
   ============================================ */

function getUserMenuHtml() {
  const profile = state.userProfile;
  const isLoggedIn = state.isRegistered && profile;
  return renderUserMenu({ profile, isLoggedIn });
}

function openUserMenu() {
  closeLocationPicker();
  closeCart();
  if (typeof dismissQuickViewSync === 'function') dismissQuickViewSync();
  if (typeof dismissProductDetailsOverlaySync === 'function') dismissProductDetailsOverlaySync();
  closeUserMenu();
  phoneFrame.insertAdjacentHTML('beforeend', getUserMenuHtml());
}

function closeUserMenu() {
  const overlay = document.getElementById('user-menu-overlay');
  if (!overlay) return;
  overlay.classList.remove('open');
  setTimeout(() => overlay.remove(), 180);
}

function openLoginFromMenu() {
  closeUserMenu();
  state.authReturnScreen = state.currentScreen;
  state.loginDraft = { email: '', password: '' };
  navigate('login');
}

function openLogoutFromMenu() {
  closeUserMenu();
  state.isRegistered = false;
  state.userProfile = null;
  state.pendingReservationAction = null;
  state.signupStep = 1;
  state.signupDraft = { email: '', phone: '', password: '', gender: '', age: '' };
  state.reservationCartLineId = null;
  showToast('Logged out');
  renderCurrentScreen();
}

function openCreateUserFromMenu() {
  openEditProfile();
}

function openCreateUserFromLogin() {
  state.signupStep = 1;
  state.signupDraft = {
    email: state.loginDraft?.email || '',
    phone: '',
    password: '',
    gender: '',
    age: '',
  };
  navigate('signup');
}

function openEditProfile() {
  closeUserMenu();
  const profile = state.userProfile;
  state.authReturnScreen = state.currentScreen;
  state.pendingReservationAction = null;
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
  syncSignupDraftFromForm();
  const errEl = document.getElementById('signup-error');
  const btn = document.getElementById('signup-submit-btn');
  const email = state.signupDraft.email.trim();
  const phone = state.signupDraft.phone.trim();
  const password = state.signupDraft.password;
  const gender = state.signupDraft.gender;
  const age = Number(state.signupDraft.age);
  const wasEditing = state.isRegistered;

  let error = '';
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    error = 'Please enter a valid email address.';
  } else if (!phone || phone.length < 8) {
    error = 'Please enter a valid phone number.';
  } else if (!wasEditing && (!password || password.length < 6)) {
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
    btn.textContent = wasEditing ? 'Saving profile...' : 'Creating account...';
  }

  state.userProfile = { email, phone, gender, age };
  state.isRegistered = true;
  state.signupStep = 1;
  state.signupDraft = { email: '', phone: '', password: '', gender: '', age: '' };

  const targetScreen = state.authReturnScreen || 'search';
  const pendingReserve = state.pendingReservationAction;
  state.pendingReservationAction = null;

  setTimeout(() => {
    navigate(targetScreen, false);
    showToast(wasEditing ? 'Profile updated' : 'Registration completed');
    if (pendingReserve && state.selectedProduct) {
      startReservationFlow(pendingReserve);
    }
  }, 450);
}

function syncSignupDraftFromForm() {
  if (!state.signupDraft) return;
  const emailEl = document.getElementById('signup-email');
  const phoneEl = document.getElementById('signup-phone');
  const passwordEl = document.getElementById('signup-password');

  if (emailEl) state.signupDraft.email = emailEl.value;
  if (phoneEl) state.signupDraft.phone = phoneEl.value;
  if (passwordEl) state.signupDraft.password = passwordEl.value;
}

function setLoginField(field, value) {
  if (!state.loginDraft || !(field in state.loginDraft)) return;
  state.loginDraft[field] = value;
}

function syncLoginDraftFromForm() {
  if (!state.loginDraft) return;
  const emailEl = document.getElementById('login-email');
  const passwordEl = document.getElementById('login-password');

  if (emailEl) state.loginDraft.email = emailEl.value;
  if (passwordEl) state.loginDraft.password = passwordEl.value;
}

function submitLogin() {
  syncLoginDraftFromForm();
  const errEl = document.getElementById('login-error');
  const btn = document.getElementById('login-submit-btn');
  const email = state.loginDraft.email.trim();
  const password = state.loginDraft.password;

  let error = '';
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    error = 'Please enter a valid email address.';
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
  if (btn) {
    btn.classList.add('btn-loading');
    btn.textContent = 'Logging in...';
  }

  state.userProfile = {
    email,
    phone: '+972-50-1234567',
    gender: 'Female',
    age: 29,
  };
  state.isRegistered = true;
  state.loginDraft = { email: '', password: '' };

  const targetScreen = state.authReturnScreen || 'search';
  const pendingReserve = state.pendingReservationAction;
  state.pendingReservationAction = null;

  setTimeout(() => {
    navigate(targetScreen, false);
    showToast('Logged in');
    if (pendingReserve && state.selectedProduct) {
      startReservationFlow(pendingReserve);
    }
  }, 450);
}

function setSignupField(field, value) {
  if (!state.signupDraft || !(field in state.signupDraft)) return;
  state.signupDraft[field] = value;
  if ((field === 'gender' || field === 'age') && state.currentScreen === 'signup') {
    renderCurrentScreen();
  }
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
