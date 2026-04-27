/* ============================================
   HANDLERS – Auth / Signup
   ============================================ */

function getUserMenuHtml() {
  const profile = state.userProfile;
  const isLoggedIn = state.isRegistered && profile;
  const savedProducts = PRODUCTS.filter(p => p.isFav);
  const initials = isLoggedIn && profile.email ? profile.email.slice(0, 1).toUpperCase() : 'S';
  const loginAction = `
        <button class="user-menu-action" onclick="openLoginFromMenu()" style="position:relative;z-index:2;">
          <span class="user-menu-action-icon">${icons.store}</span>
          <span>
            <strong>Log in</strong>
            <small>Use an existing Save account</small>
          </span>
        </button>`;
  const createUserAction = `
        <button class="user-menu-action" onclick="openCreateUserFromMenu()" style="position:relative;z-index:2;">
          <span class="user-menu-action-icon">${icons.menu}</span>
          <span>
            <strong>Create user</strong>
            <small>Email, phone, password, gender and age</small>
          </span>
        </button>`;
  const favoritesAction = `
        <button class="user-menu-action" onclick="openFavoritesFromMenu()" style="position:relative;z-index:2;">
          <span class="user-menu-action-icon">${icons.heart}</span>
          <span>
            <strong>Favorites</strong>
            <small>${savedProducts.length ? `${savedProducts.length} saved items` : 'No saved items yet'}</small>
          </span>
        </button>`;
  const profileAction = `
        <button class="user-menu-action" onclick="openEditProfile()" style="position:relative;z-index:2;">
          <span class="user-menu-action-icon">${icons.menu}</span>
          <span>
            <strong>Update profile</strong>
            <small>Change email, phone, gender and age</small>
          </span>
        </button>`;

  return `
  <div class="user-menu-overlay open" id="user-menu-overlay" onclick="closeUserMenu()">
    <div class="user-menu-drawer" role="dialog" aria-modal="true" aria-label="User menu" onclick="event.stopPropagation()">
      <div class="user-menu-handle"></div>
      <div class="user-menu-header">
        <div class="user-avatar">${initials}</div>
        <div class="user-menu-profile">
          <p class="user-menu-name">${isLoggedIn ? profile.email : 'Guest user'}</p>
          <p class="user-menu-meta">${isLoggedIn ? `${profile.phone} · ${profile.gender}, ${profile.age}` : 'Log in or create a user to save items'}</p>
          ${isLoggedIn ? `<button class="user-menu-logout" onclick="openLogoutFromMenu()">Logout</button>` : ''}
        </div>
        <button class="icon-btn" onclick="closeUserMenu()" aria-label="Close menu">${icons.xmark}</button>
      </div>

      <div class="user-menu-actions">
        ${isLoggedIn ? `${profileAction}${favoritesAction}` : `${loginAction}${createUserAction}`}
      </div>

      ${isLoggedIn && savedProducts.length ? `
      <div class="user-menu-saved-preview">
        <div class="user-menu-section-title">What you saved</div>
        ${savedProducts.slice(0, 3).map(p => `
          <button class="saved-preview-item" onclick="openSavedProductFromMenu('${p.id}')" style="position:relative;z-index:2;">
            <span class="saved-preview-thumb" style="background:${getProductGradient(p.imgType)};">${getProductEmoji(p.imgType)}</span>
            <span class="saved-preview-copy">
              <strong>${p.name}</strong>
              <small>${p.brand} · $${p.price}</small>
            </span>
            <span class="saved-preview-view">View</span>
          </button>
        `).join('')}
      </div>
      ` : ''}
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
  state.pendingSaveProductId = null;
  state.pendingReservationAction = null;
  state.signupStep = 1;
  state.signupDraft = { email: '', phone: '', password: '', gender: '', age: '' };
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
  syncSignupDraftFromForm();
  const errEl = document.getElementById('signup-error');
  const btn = document.getElementById('signup-submit-btn');
  const email = state.signupDraft.email.trim();
  const phone = state.signupDraft.phone.trim();
  const password = state.signupDraft.password;
  const gender = state.signupDraft.gender;
  const age = Number(state.signupDraft.age);
  const wasEditing = state.isRegistered && !state.pendingSaveProductId;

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
  setTimeout(() => {
    navigate(targetScreen, false);
    showToast('✅ Logged in');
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
