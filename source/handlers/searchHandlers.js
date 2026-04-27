/* ============================================
   HANDLERS – Search
   ============================================ */

function toggleCategory(cat) {
  syncSearchFieldsFromForm();
  const idx = state.selectedCategories.indexOf(cat);
  if (idx > -1) {
    state.selectedCategories.splice(idx, 1);
  } else {
    state.selectedCategories = [cat]; // Single category selection
  }
  renderCurrentScreen();
}

function selectGender(g) {
  syncSearchFieldsFromForm();
  state.selectedGender = state.selectedGender === g ? '' : g;
  renderCurrentScreen();
}

function toggleSize(s) {
  syncSearchFieldsFromForm();
  const idx = state.selectedSizes.indexOf(s);
  if (idx > -1) {
    state.selectedSizes.splice(idx, 1);
  } else {
    state.selectedSizes.push(s);
  }
  renderCurrentScreen();
}

function selectRadius(r) {
  syncSearchFieldsFromForm();
  state.radiusKm = r;
  renderCurrentScreen();
}

function syncSearchFieldsFromForm() {
  const inp = document.getElementById('search-query-input');
  const priceMin = document.getElementById('price-min');
  const priceMax = document.getElementById('price-max');

  if (inp) state.searchQuery = inp.value.trim();
  if (priceMin) state.priceMin = priceMin.value;
  if (priceMax) state.priceMax = priceMax.value;
}

function setSearch(q) {
  syncSearchFieldsFromForm();
  state.searchQuery = q;
  renderCurrentScreen();
  setTimeout(() => {
    const inp = document.getElementById('search-query-input');
    if (inp) inp.value = q;
  }, 50);
}

function submitSearch() {
  syncSearchFieldsFromForm();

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

function setSort(sortType) {
  document.querySelectorAll('.sort-opt').forEach(el => {
    el.classList.toggle('active', el.id === `sort-${sortType}`);
    el.setAttribute('aria-pressed', el.id === `sort-${sortType}`);
  });
  showToast(`Sorted by ${sortType}`);
}

function expandRadius() {
  state.radiusKm = Math.min(state.radiusKm + 5, 50);
  showToast(`Search radius expanded to ${state.radiusKm} km`);
  navigate('results');
}
