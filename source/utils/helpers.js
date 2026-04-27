/* ============================================
   UTILS – Helper Functions
   ============================================ */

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
  const emojis = { dress: '👗', trousers: '👖', blazer: '🧥', skirt: '👗' };
  return emojis[type] || '👔';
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
    <div class="barcode-bar" style="width:${w * 3}px;height:${colors[i] ? '48px' : '32px'};background:${colors[i] ? 'var(--ink-900)' : 'var(--ink-100)'};"></div>
  `).join('');
}

function createProductPlaceholder(imgType) {
  const div = document.createElement('div');
  div.className = 'product-card-img-placeholder';
  div.style.background = getProductGradient(imgType);
  div.innerHTML = `<span style="font-size:48px;">${getProductEmoji(imgType)}</span>`;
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
