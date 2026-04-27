/* ============================================
   COMPONENT – Header
   ============================================ */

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
