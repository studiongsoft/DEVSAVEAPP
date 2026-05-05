/* ============================================
   COMPONENT – Status Hero
   ============================================ */

function renderStatusHero({ variant, icon, title, subtitle, highlight = '', animate = 'animate-in', extraIconClass = '' }) {
  return `
  <div class="status-hero ${animate}">
    <div class="status-icon-wrap ${variant || ''} ${extraIconClass}">
      ${icon}
    </div>
    <h1 class="status-title">${title}</h1>
    <p class="status-subtitle">${subtitle}</p>
    ${highlight ? `<div class="status-highlight">${highlight}</div>` : ''}
  </div>`;
}

const statusIcons = {
  pending: icons.pending,
  confirmed: icons.confirmed,
  expired: icons.expired,
  rejected: icons.rejected,
  locationDenied: icons.locationDenied,
};

const saveStatusSteps = [
  'Pending Approval',
  'Preparing the Items',
  'Saved for a Pickup',
];

const saveStatusCurrentStepIconByIndex = {
  0: 'assets/icons/vuesax/linear/Property 1=Panding.svg',
  1: 'assets/images/status-current-cooking-icon.png',
  2: 'assets/icons/vuesax/linear/Property 1=Shopping Bag.svg',
};

const saveStatusTrackerConfigByVariant = {
  pending: {
    trackerStep: 0,
    useBrandForCurrentTrackerStep: true,
  },
  confirmed: {
    trackerStep: 2,
    useBrandForCurrentTrackerStep: true,
  },
  pickup: {
    trackerStep: 2,
    useBrandForCurrentTrackerStep: true,
  },
};

function renderSaveStatusStepIcon(isCurrent, isComplete, stepIndex, isFinalStep, useBrandForCurrent = false) {
  if (isCurrent) {
    const stepIconSrc = saveStatusCurrentStepIconByIndex[stepIndex];
    if (stepIconSrc) {
      return `<img class="save-status-tracker__brand" src="${stepIconSrc}" alt="" aria-hidden="true">`;
    }
    if (isFinalStep || useBrandForCurrent) {
      return `<img class="save-status-tracker__brand" src="assets/images/Brand Icons.svg" alt="" aria-hidden="true">`;
    }
  }
  if (!isCurrent && !isComplete) {
    return `<span class="save-status-tracker__check save-status-tracker__check--future" aria-hidden="true"></span>`;
  }
  return `
  <span class="save-status-tracker__check${isComplete || isCurrent ? ' save-status-tracker__check--complete' : ''}" aria-hidden="true">
    ${icons.check}
  </span>`;
}

function renderSaveStatusTracker(activeStep = 3, useBrandForCurrent = false) {
  const safeActiveStep = Math.max(0, Math.min(activeStep, saveStatusSteps.length - 1));
  return `
  <div class="save-status-tracker" aria-label="Reservation status">
    ${saveStatusSteps.map((label, index) => {
      const isCurrent = index === safeActiveStep;
      const isComplete = index < safeActiveStep;
      const stateClass = isCurrent ? ' save-status-tracker__step--current' : isComplete ? ' save-status-tracker__step--complete' : '';
      return `
      <div class="save-status-tracker__step${stateClass}">
        ${renderSaveStatusStepIcon(isCurrent, isComplete, index, index === saveStatusSteps.length - 1, useBrandForCurrent)}
        <span class="save-status-tracker__label">${label}</span>
      </div>
      ${index < saveStatusSteps.length - 1 ? '<span class="save-status-tracker__line" aria-hidden="true"></span>' : ''}`;
    }).join('')}
  </div>`;
}

function getSaveStatusProductContext() {
  const product = state.selectedProduct || PRODUCTS[0];
  const store = state.selectedStore || STORE_LIST[0];
  return { product, store };
}

function renderSaveStatusProductCard() {
  const { product, store } = getSaveStatusProductContext();
  const productName = escapeHtml(product?.name || 'Selected item');
  const size = escapeHtml(state.selectedSize || product?.sizes?.[0] || 'M');
  const storeName = escapeHtml(store?.name || 'Selected store');
  const distance = escapeHtml(store?.distance || product?.nearestDist || '');
  const imageSrc = escapeHtml(product?.imageSrc || 'assets/images/black_dress.png');
  const price = product?.price != null ? `$${product.price}` : '$89';

  return `
  <article class="save-status-product">
    <div class="save-status-product__media">
      <img src="${imageSrc}" alt="${productName}" class="save-status-product__img">
    </div>
    <div class="save-status-product__body">
      <h2 class="save-status-product__title">${productName}</h2>
      <p class="save-status-product__meta">Size: ${size}</p>
      <p class="save-status-product__meta">Store: ${storeName}</p>
      <p class="save-status-product__price">${price}</p>
      ${distance ? `
      <p class="save-status-product__distance">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M6 10.5S9.75 7.35 9.75 4.65A3.75 3.75 0 0 0 2.25 4.65C2.25 7.35 6 10.5 6 10.5Z" stroke="currentColor" stroke-width="1.2"/>
          <circle cx="6" cy="4.65" r="1.2" stroke="currentColor" stroke-width="1.2"/>
        </svg>
        <span>${distance} away</span>
      </p>` : ''}
    </div>
  </article>`;
}

function renderSaveStatusNotice({ timer = '', label = '' }) {
  if (!timer && !label) return '';
  return `
  <div class="save-status-notice">
    ${timer ? `<div class="save-status-notice__timer" id="countdown-display" aria-live="polite">${escapeHtml(timer)}</div>` : ''}
    ${label ? `<div class="save-status-notice__label">${escapeHtml(label)}</div>` : ''}
  </div>`;
}

function renderSaveStatusPage({
  variant,
  trackerStep,
  useBrandForCurrentTrackerStep,
  showTracker = true,
  topIconSrc = '',
  title,
  subtitle,
  noticeTimer = '',
  noticeLabel = '',
  ctaLabel,
  ctaAction,
  ctaScreen = '',
  ctaMessage = '',
  ctaAriaLabel = '',
}) {
  const actionAttrs = [
    `data-action="${ctaAction}"`,
    ctaScreen ? `data-screen="${ctaScreen}"` : '',
    ctaMessage ? `data-message="${escapeHtml(ctaMessage)}"` : '',
  ].filter(Boolean).join(' ');

  const trackerConfig = saveStatusTrackerConfigByVariant[variant] || {};
  const resolvedTrackerStep = trackerStep ?? trackerConfig.trackerStep ?? 3;
  const resolvedUseBrandForCurrent = useBrandForCurrentTrackerStep ?? trackerConfig.useBrandForCurrentTrackerStep ?? false;

  return `
  ${headerHTML(true)}
  <div class="screen-content save-status-screen save-status-screen--${variant}">
    <div class="save-status-screen__main">
      ${topIconSrc ? `<img class="save-status-top-icon" src="${escapeHtml(topIconSrc)}" alt="" aria-hidden="true">` : ''}
      ${showTracker ? renderSaveStatusTracker(resolvedTrackerStep, resolvedUseBrandForCurrent) : ''}
      <section class="save-status-copy">
        <h1 class="save-status-title">${escapeHtml(title)}</h1>
        <p class="save-status-subtitle">${escapeHtml(subtitle)}</p>
      </section>
      ${renderSaveStatusNotice({ timer: noticeTimer, label: noticeLabel })}
      ${renderSaveStatusProductCard()}
    </div>
    <button type="button" class="btn btn-primary button button--primary button--lg button--block save-status-cta"
      ${actionAttrs}
      aria-label="${escapeHtml(ctaAriaLabel || ctaLabel)}">
      ${escapeHtml(ctaLabel)}
    </button>
  </div>`;
}
