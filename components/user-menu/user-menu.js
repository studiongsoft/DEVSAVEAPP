/* ============================================
   COMPONENT – User Menu
   ============================================ */

function renderUserMenuAction({ action, icon, title, subtitle }) {
  return `
  <button class="user-menu-action btn btn-secondary button button--secondary button--block click-layer" data-action="${action}" aria-label="${title}">
    <span class="button__label">${title}</span>
  </button>`;
}

function renderUserMenu({ profile, isLoggedIn }) {
  const initials = isLoggedIn && profile.email ? profile.email.slice(0, 1).toUpperCase() : 'S';
  const userVisual = isLoggedIn
    ? `<div class="user-avatar">${initials}</div>`
    : `
      <div class="user-menu-brand-icon" aria-hidden="true">
        <img src="assets/images/Brand Icons.svg" alt="">
      </div>`;
  const actions = isLoggedIn
    ? [
        renderUserMenuAction({
          action: 'open-edit-profile',
          icon: icons.menu,
          title: 'Update profile',
          subtitle: 'Change email, phone, gender and age',
        }),
      ].join('')
    : [
        renderUserMenuAction({
          action: 'open-login',
          icon: icons.store,
          title: 'Log in',
          subtitle: 'Use an existing Save account',
        }),
        renderUserMenuAction({
          action: 'open-create-user',
          icon: icons.menu,
          title: 'Create user',
          subtitle: 'Email, phone, password, gender and age',
        }),
      ].join('');

  return `
  <div class="user-menu-overlay open" id="user-menu-overlay" data-action="close-user-menu-overlay">
    <div class="user-menu-drawer" role="dialog" aria-modal="true" aria-label="User menu">
      <div class="user-menu-handle"></div>
      <div class="user-menu-header">
        ${userVisual}
        <div class="user-menu-profile">
          <p class="user-menu-name">${isLoggedIn ? profile.email : 'Guest user'}</p>
          <p class="user-menu-meta">${isLoggedIn ? `${profile.phone} · ${profile.gender}, ${profile.age}` : 'Log in or create a user to SAVE items from your cart'}</p>
          ${isLoggedIn ? `<button class="user-menu-logout" data-action="logout">Logout</button>` : ''}
        </div>
        <button class="icon-btn" data-action="close-user-menu" aria-label="Close menu">${icons.xmark}</button>
      </div>

      <div class="user-menu-actions">
        ${actions}
      </div>
    </div>
  </div>`;
}
