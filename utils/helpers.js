/* ============================================
   UTILS – Helper Functions
   ============================================ */

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Parse demo distance strings like "300m" or "1.2km" for sorting. */
function nearestDistToMeters(dist) {
  const s = String(dist ?? '').trim().toLowerCase();
  const m = s.match(/^([\d.]+)\s*(km|m)$/);
  if (!m) return Number.POSITIVE_INFINITY;
  const n = parseFloat(m[1]);
  return m[2] === 'km' ? n * 1000 : n;
}

const RADIUS_PRESET_KM = [1, 5, 10];
const RADIUS_KM_MIN = 1;
const RADIUS_KM_MAX = 50;

function isCustomSearchRadius(km) {
  return !RADIUS_PRESET_KM.includes(Number(km));
}

/**
 * Single-row radius: 1 / 5 / 10 km presets + Other with optional number input.
 * @param {{ inputId: string }} opts
 */
function renderSearchRadiusRowInnerHTML(opts) {
  const inputId = opts.inputId;
  const km = Number(state.radiusKm);
  const customActive = isCustomSearchRadius(km);
  const presetsHtml = RADIUS_PRESET_KM.map(r => `
    <button type="button"
      class="filter-opt chip chip--sm${km === r ? ' selected chip--active' : ''}"
      data-action="select-radius"
      data-radius="${r}"
      aria-pressed="${km === r}"
      aria-label="${r} km">${r} km</button>`).join('');
  const otherBtn = `
    <button type="button"
      class="filter-opt chip chip--sm${customActive ? ' selected chip--active' : ''}"
      data-action="select-radius-other"
      aria-pressed="${customActive}"
      aria-label="Custom radius, enter kilometers">Other</button>`;
  const customField = customActive ? `
    <span class="search-radius-custom-wrap">
      <input type="number" class="search-radius-custom-input" id="${inputId}"
        min="${RADIUS_KM_MIN}" max="${RADIUS_KM_MAX}" step="1"
        value="${km}" data-scope="search-radius" data-field="custom-km"
        aria-label="Radius in kilometers" />
      <span class="search-radius-custom-suffix" aria-hidden="true">km</span>
    </span>` : '';
  return `${presetsHtml}${otherBtn}${customField}`;
}

function getProductGradient(type) {
  const gradients = {
    dress: 'linear-gradient(145deg, #2A2A2A 0%, #1A1A1E 60%, #3A3A42 100%)',
    trousers: 'linear-gradient(145deg, #6B5E4E 0%, #4A3728 60%, #8B7355 100%)',
    blazer: 'linear-gradient(145deg, #C8B8A2 0%, #B8A892 60%, #D8C8B2 100%)',
    skirt: 'linear-gradient(145deg, #8B8982 0%, #6E6B63 60%, #A8A49C 100%)',
  };
  return gradients[type] || 'linear-gradient(145deg, #E4E4E7 0%, #D4D4D8 100%)';
}

function getProductEmoji(type) {
  const iconNames = {
    dress: 'dress',
    trousers: 'jeans',
    blazer: 'jacket',
    skirt: 'skirt',
  };
  return renderIcon(iconNames[type] || 'tag', 'app-icon product-type-icon');
}

function getProductBgClass(type) {
  return `product-bg-${['dress', 'trousers', 'blazer', 'skirt'].includes(type) ? type : 'default'}`;
}

function getColorSwatchClass(color) {
  return `color-swatch--${String(color).replace('#', '').toLowerCase()}`;
}

function getExpiryTime() {
  const now = new Date();
  now.setMinutes(now.getMinutes() + 60);
  return now.toTimeString().slice(0, 5);
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => toast.classList.remove('show'), 2800);
}

function generateBarcodeBars() {
  const widths = [1,2,1,1,3,1,2,1,1,2,3,1,1,2,1,1,2,1,3,1,1,2,1,1,3,2,1,1,2,1];
  const colors = [true,false,true,false,true,false,true,false,true,false,true,false,true,false,true,false,true,false,true,false,true,false,true,false,true,false,true,false,true,false];
  return widths.map((w, i) => `
    <div class="barcode-bar barcode-bar--w${w} ${colors[i] ? 'barcode-bar--tall' : 'barcode-bar--short'}"></div>
  `).join('');
}

function createProductPlaceholder(imgType) {
  const div = document.createElement('div');
  div.className = `product-card-img-placeholder ${getProductBgClass(imgType)}`;
  div.innerHTML = `<span class="placeholder-emoji">${getProductEmoji(imgType)}</span>`;
  return div;
}

// Make createProductPlaceholder available globally for onerror handlers
window.createProductPlaceholder = createProductPlaceholder;

let countdownInterval = null;

function startCountdown() {
  if (countdownInterval) clearInterval(countdownInterval);
  let secondsLeft = 3540; // 59 minutes

  function updateCountdown() {
    const display = document.getElementById('countdown-display');
    if (!display) {
      clearInterval(countdownInterval);
      return;
    }
    const m = Math.floor(secondsLeft / 60);
    const s = secondsLeft % 60;
    display.textContent = `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')} remaining`;

    if (secondsLeft < 600) {
      display.style.color = 'var(--save-red)';
    }
    if (secondsLeft <= 0) {
      clearInterval(countdownInterval);
      display.textContent = 'Reservation expired';
      setTimeout(() => navigate('expired'), 1500);
    }
    secondsLeft--;
  }

  updateCountdown();
  countdownInterval = setInterval(updateCountdown, 1000);
}
