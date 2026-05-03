/* ============================================
   COMPONENT – Auth Form Parts
   ============================================ */

function renderAuthHero({ badge, title, subtitle, progress = '' }) {
  return `
  <div class="signup-hero auth-hero">
    <div class="signup-hero-badge auth-hero-badge">${badge}</div>
    <h1 class="section-title auth-title">${title}</h1>
    <p class="section-subtitle auth-subtitle">${subtitle}</p>
    ${progress}
  </div>`;
}

function renderAuthInput({ id, label, value, scope, field, type = 'text', placeholder = '', inputClass = 'input-card__input', labelClass = 'input-card__label', wrapperClass = 'input-card' }) {
  return `
  <div class="${wrapperClass}">
    <label class="${labelClass}" for="${id}">${label}</label>
    <input type="${type}" id="${id}" class="${inputClass}" value="${value}" data-scope="${scope}" data-field="${field}" placeholder="${placeholder}" aria-label="${label}">
  </div>`;
}

function renderSignupChipGroup({ title, options, field, activeValue }) {
  return `
  <div class="signup-select-card auth-select-card">
    <p class="signup-card-title">${title}</p>
    <div class="signup-chip-row">
      ${options.map(option => {
        const label = typeof option === 'object' ? option.label : option;
        const value = typeof option === 'object' ? option.value : option;
        const active = String(activeValue) === String(value);
        return `
        <button class="signup-chip chip chip--sm${active ? ' selected chip--active' : ''}" data-action="set-signup-field" data-field="${field}" data-value="${value}" aria-pressed="${active}">
          ${label}
        </button>`;
      }).join('')}
    </div>
  </div>`;
}

function renderSignupProgress(step) {
  return `
  <div class="signup-progress">
    <span class="signup-progress-dot${step === 1 ? ' active' : ' done'}"></span>
    <span class="signup-progress-line${step === 2 ? ' active' : ''}"></span>
    <span class="signup-progress-dot${step === 2 ? ' active' : ''}"></span>
  </div>
  <p class="signup-step-label">${step === 1 ? 'Step 1 of 2 · Contact' : 'Step 2 of 2 · Personalize'}</p>`;
}
