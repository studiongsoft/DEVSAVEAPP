/* ============================================
   CORE – Navigation Demo Bar
   ============================================ */

const SCREEN_LABELS = {
  search: '🔍 Search',
  results: '📋 Results',
  favorites: '♡ Saved',
  login: '🔐 Login',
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

  Object.entries(SCREEN_LABELS).forEach(([key, labelText]) => {
    const btn = document.createElement('button');
    btn.className = 'nav-demo-btn';
    btn.id = `nav-${key}`;
    btn.textContent = labelText;
    btn.setAttribute('aria-label', `Go to ${labelText} screen`);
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
