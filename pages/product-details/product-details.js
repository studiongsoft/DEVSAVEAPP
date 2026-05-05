/* ============================================
   SCREEN – Product Details
   ============================================ */

/** Women's general apparel — approximate; brands may differ. */
const WOMENS_SIZE_CONVERSION_ROWS = [
  { size: 'XS', us: '0–2', uk: '4–6', eu: '32–34' },
  { size: 'S', us: '4–6', uk: '8–10', eu: '36–38' },
  { size: 'M', us: '8–10', uk: '12', eu: '40–42' },
  { size: 'L', us: '12–14', uk: '14–16', eu: '44–46' },
  { size: 'XL', us: '16–18', uk: '18–20', eu: '48–50' },
  { size: '2XL', us: '20–22', uk: '22–24', eu: '52–54' },
];

function renderSizeConversionBody() {
  const bodyRows = WOMENS_SIZE_CONVERSION_ROWS.map(row => {
    const active = state.selectedSize === row.size;
    return `
      <tr class="${active ? 'size-conversion-row--active' : ''}">
        <th scope="row">${row.size}</th>
        <td>${row.us}</td>
        <td>${row.uk}</td>
        <td>${row.eu}</td>
      </tr>`;
  }).join('');

  return `
    <p class="size-chart-panel__intro">Letter sizes to US / UK / EU (women’s general). Check the brand for your exact fit.</p>
    <div class="size-conversion-scroll size-conversion-scroll--in-panel">
      <table class="size-conversion-table">
        <thead>
          <tr>
            <th scope="col">Size</th>
            <th scope="col">US</th>
            <th scope="col">UK</th>
            <th scope="col">EU</th>
          </tr>
        </thead>
        <tbody>${bodyRows}</tbody>
      </table>
    </div>`;
}

function renderSizeChartOverlay() {
  return `
  <div class="size-chart-overlay" id="size-chart-overlay" data-action="close-size-chart-overlay">
    <div class="size-chart-panel" role="dialog" aria-modal="true" aria-labelledby="size-chart-title">
      <div class="size-chart-panel__handle" aria-hidden="true"></div>
      <div class="size-chart-panel__header">
        <h2 id="size-chart-title" class="size-chart-panel__title">Size chart</h2>
        <button type="button" class="icon-btn size-chart-panel__close" data-action="close-size-chart" aria-label="Close size chart">${icons.xmark}</button>
      </div>
      <div class="size-chart-panel__body">
        ${renderSizeConversionBody()}
      </div>
    </div>
  </div>`;
}

function openSizeChartOverlay() {
  if (document.getElementById('size-chart-overlay')) return;
  phoneFrame.insertAdjacentHTML('beforeend', renderSizeChartOverlay());
  requestAnimationFrame(() => {
    const el = document.getElementById('size-chart-overlay');
    if (el) el.classList.add('open');
  });
}

function closeSizeChartOverlay() {
  const el = document.getElementById('size-chart-overlay');
  if (!el) return;
  el.classList.remove('open');
  setTimeout(() => {
    const still = document.getElementById('size-chart-overlay');
    if (still && !still.classList.contains('open')) still.remove();
  }, 260);
}

function refreshSizeChartOverlayIfOpen() {
  const body = document.querySelector('#size-chart-overlay .size-chart-panel__body');
  if (!body) return;
  body.innerHTML = renderSizeConversionBody();
}

function renderProductDisplayTitle(name) {
  const words = String(name || '').trim().split(/\s+/).filter(Boolean);
  if (!words.length) return '';
  const emphasis = words.pop();
  const lead = words.join(' ');
  return `${lead ? `<span>${escapeHtml(lead)}</span>` : ''}<em>${escapeHtml(emphasis)}</em>`;
}

function getProductGalleryImages(product) {
  if (!product) return [];
  if (Array.isArray(product.gallery) && product.gallery.length > 0) {
    return product.gallery.filter(Boolean);
  }
  const main = product.imageSrc || (product.id === 'p1' ? 'assets/images/black_dress.png' : '');
  return main ? [main] : [];
}

function renderProductHeroGalleryParts(product) {
  const urls = getProductGalleryImages(product);
  const nameSafe = escapeHtml(product.name);

  if (!urls.length) {
    return {
      slider: `<div class="hero-placeholder">
             <span class="hero-placeholder-emoji">${getProductEmoji(product.imgType)}</span>
           </div>`,
      dots: '',
    };
  }

  const slides = urls.map((src, i) => `
    <div class="product-hero-slide" role="group" aria-roledescription="slide" aria-label="Photo ${i + 1} of ${urls.length}">
      <img src="${escapeHtml(src)}" alt="${i === 0 ? nameSafe : ''}" class="product-hero-img" data-fallback-img-type="${product.imgType}">
    </div>`).join('');

  const dots = urls.length > 1
    ? `<div class="product-hero-dots" role="tablist" aria-label="Product photos">${urls.map((_, i) => `
    <button type="button" class="product-hero-dot${i === 0 ? ' product-hero-dot--active' : ''}"
      data-action="product-gallery-dot"
      data-gallery-index="${i}"
      aria-label="Photo ${i + 1} of ${urls.length}"
      aria-current="${i === 0 ? 'true' : 'false'}"></button>`).join('')}
    </div>`
    : '';

  const slider = `
    <div class="product-hero-slider">
      <div class="product-hero-track" tabindex="0" aria-label="Product photos, swipe or use dots">
        ${slides}
      </div>
    </div>`;

  return { slider, dots };
}

let productGalleryScrollCleanup = null;

function cleanupProductHeroGallery() {
  if (!productGalleryScrollCleanup) return;
  productGalleryScrollCleanup();
  productGalleryScrollCleanup = null;
}

function setupProductHeroGallery() {
  cleanupProductHeroGallery();
  const heroRoot =
    document.querySelector('#product-details-overlay .product-hero')
    || document.querySelector('.screen.active .product-hero');
  const track = heroRoot?.querySelector('.product-hero-track');
  const dots = heroRoot?.querySelectorAll('.product-hero-dot');
  if (!track || !dots?.length) return;

  const syncDots = () => {
    const w = track.clientWidth;
    if (!w) return;
    const i = Math.min(Math.round(track.scrollLeft / w), dots.length - 1);
    dots.forEach((d, idx) => {
      const on = idx === i;
      d.classList.toggle('product-hero-dot--active', on);
      d.setAttribute('aria-current', on ? 'true' : 'false');
    });
  };

  const onScroll = () => {
    syncDots();
  };
  track.addEventListener('scroll', onScroll, { passive: true });
  syncDots();
  requestAnimationFrame(() => syncDots());

  productGalleryScrollCleanup = () => {
    track.removeEventListener('scroll', onScroll);
  };
}

function scrollProductGalleryTo(index) {
  const heroRoot =
    document.querySelector('#product-details-overlay .product-hero')
    || document.querySelector('.screen.active .product-hero');
  const track = heroRoot?.querySelector('.product-hero-track');
  if (!track) return;
  const w = track.clientWidth;
  track.scrollTo({ left: Math.max(0, index) * w, behavior: 'smooth' });
}

/**
 * @param {{ sheet?: boolean, closeAction?: string }} options
 * @returns {string|null} Full-screen markup, or scroll+footer inner markup when sheet=true
 */
function buildProductDetailsHTML(options = {}) {
  const sheet = !!options.sheet;
  const closeAction = options.closeAction || (sheet ? 'close-product-overlay' : 'back');
  const p = state.selectedProduct;
  if (!p) return null;

  const galleryUrls = getProductGalleryImages(p);
  const singleStoreOnly = p.storeCount === 1;
  const primaryStore = STORE_LIST.find(s => s.chain.toLowerCase() === p.brand.toLowerCase()) || STORE_LIST[0];
  const productOffers = getProductOffers(p);
  const primaryOffer = productOffers[0] || null;
  const showSizeChartLink = p.gender === 'Women' || !p.gender;
  const activeColor = state.selectedColor || p.colors?.[0] || '';
  const descPreviewLen = 100;
  const descRaw = p.description || '';
  const descNeedsToggle = descRaw.length > descPreviewLen;
  const descFull = escapeHtml(descRaw);
  const descPreview = descNeedsToggle
    ? `${escapeHtml(descRaw.slice(0, descPreviewLen))}…`
    : descFull;

  const heroClasses = [
    sheet ? 'product-hero product-hero--sheet' : 'product-hero',
    galleryUrls.length ? '' : getProductBgClass(p.imgType),
  ].filter(Boolean).join(' ');

  const closeLabel = sheet ? 'Close product' : 'Go back';

  const { slider: heroSliderHtml, dots: heroDotsHtml } = renderProductHeroGalleryParts(p);

  const shellHTML = `
  <div class="relative-shell">
    <div class="${heroClasses}">
      ${heroSliderHtml}
      <div class="product-hero-gradient"></div>
      ${heroDotsHtml}
      <header class="app-header transparent transparent-header-layer">
        <div class="product-hero-header-handle" aria-hidden="true"></div>
        <div class="header-inline-row">
          <button class="icon-btn header-back frosted-icon"
                  data-action="${closeAction}" aria-label="${closeLabel}" id="back-btn-details">
            ${sheet ? icons.xmark : icons.back}
          </button>
        </div>
        <div class="header-actions">
          ${headerCartButtonHTML()}
        </div>
      </header>
    </div>
  </div>`;

  const titleId = sheet ? ' id="product-details-sheet-title"' : '';
  const productActionsHTML = `
    <div class="product-sheet-actions" aria-label="Product actions">
      <button type="button"
        id="save-product-btn"
        class="btn btn-primary button button--primary button--block product-sheet-action${!state.selectedSize ? ' disabled' : ''}"
        data-action="${state.selectedSize ? 'reservation-flow' : 'show-size-required'}"
        ${state.selectedSize ? `data-reservation-action="${singleStoreOnly ? 'singleStore' : 'chooseStore'}"` : ''}
        aria-label="SAVE — reserve this item"
        ${!state.selectedSize ? 'aria-disabled="true"' : ''}>Save</button>
      <button type="button"
        id="add-to-cart-btn"
        class="btn btn-secondary button button--secondary button--block product-sheet-action${!state.selectedSize ? ' disabled' : ''}"
        data-action="${state.selectedSize ? 'add-to-cart' : 'show-size-required'}"
        aria-label="Add to cart"
        ${!state.selectedSize ? 'aria-disabled="true"' : ''}>
        ${renderIcon('add', 'app-icon product-sheet-action__plus')}
        ${state.activeCartLineId ? 'Update cart line' : 'Add to cart'}
      </button>
    </div>`;

  const screenMainHTML = `
  <div class="screen-content${sheet ? ' screen-content--product-sheet' : ''}">
    <div class="product-info-block">
      <div class="product-brand-line">${p.brand}</div>
      <h1 class="product-title"${titleId}>${sheet ? renderProductDisplayTitle(p.name) : escapeHtml(p.name)}</h1>
      ${sheet ? '<div class="product-title-divider" aria-hidden="true"></div>' : ''}
      ${descNeedsToggle ? `
      <p class="product-description" id="product-desc">
        <span class="product-description__preview" id="product-desc-preview">${descPreview}</span>
        <span class="product-description__full" id="product-desc-full" hidden>${descFull}</span>
        <button type="button" class="read-more-btn" data-action="toggle-desc" id="read-more-btn" aria-expanded="false" aria-controls="product-desc-preview product-desc-full">Read more</button>
      </p>
      ` : `
      <p class="product-description" id="product-desc">${descFull}</p>
      `}
      <div class="product-price-main">${sheet ? `<span>$${p.price}</span><small>.00</small>` : `$${p.price}`}</div>
      <div class="filter-group product-option-group">
        <p class="filter-label">Color</p>
        <div class="color-selector" role="group" aria-label="Select color">
          ${p.colors.map((c, i) => `
            <button
              class="color-swatch ${getColorSwatchClass(c)}${activeColor === c ? ' selected' : ''}"
              data-action="select-color"
              data-color="${c}"
              aria-label="Color ${c}" aria-pressed="${activeColor === c}"
              id="color-${i}">
            </button>
          `).join('')}
        </div>
      </div>

      <div class="filter-group product-option-group">
        <div class="filter-label-row">
          <p class="filter-label filter-label--inline">Size <span class="required-mark">*</span></p>
          ${showSizeChartLink ? `
          <button type="button" class="size-chart-link" data-action="open-size-chart">Size chart</button>
          ` : ''}
        </div>
        <div class="size-selector" role="group" aria-label="Select size">
          ${p.sizes.map(s => `
            <button
              class="size-opt${state.selectedSize === s ? ' selected' : ''}"
              data-action="select-product-size"
              data-size="${s}"
              aria-label="Size ${s}" aria-pressed="${state.selectedSize === s}"
              id="size-opt-${s}">
              ${s}
            </button>
          `).join('')}
        </div>
        ${!state.selectedSize ? `
          <p class="size-hint" id="size-hint">
            Select your size to check store availability
          </p>
        ` : ''}
      </div>
    </div>

    ${sheet
      ? renderProductAvailabilityPanel({ product: p, singleStoreOnly, primaryStore })
      : renderAvailabilityCard({ product: p, singleStoreOnly, primaryStore })
    }

    ${sheet ? productActionsHTML : ''}

    ${sheet
      ? renderProductSpecialOffersPanel(p, primaryOffer)
      : productOffers.length ? `
      <div class="section-block section-block--bordered">
        <p class="section-heading">Special offer for ${p.brand}</p>
        <p class="section-copy">Available with this brand</p>
      </div>
      <div class="stack-list" role="list" aria-label="${p.brand} offers">
        ${productOffers.map(o => renderOfferCard(o)).join('')}
      </div>
      ` : ''
    }

  </div>`;

  const footerHTML = renderBottomBar([
    {
      id: 'save-product-btn',
      className: `btn btn-primary${!state.selectedSize ? ' disabled' : ''}`,
      attrs: {
        'data-action': state.selectedSize ? 'reservation-flow' : 'show-size-required',
        'data-reservation-action': state.selectedSize ? (singleStoreOnly ? 'singleStore' : 'chooseStore') : null,
      },
      disabled: !state.selectedSize,
      ariaLabel: 'SAVE — reserve this item',
      icon: '',
      label: 'SAVE',
    },
    {
      id: 'add-to-cart-btn',
      className: `btn btn-ghost btn-sm${!state.selectedSize ? ' disabled' : ''}`,
      attrs: {
        'data-action': state.selectedSize ? 'add-to-cart' : 'show-size-required',
      },
      disabled: !state.selectedSize,
      ariaLabel: 'Add to cart',
      icon: icons.add,
      label: state.activeCartLineId ? 'Update cart line' : 'Add to cart',
    },
  ], sheet ? { row: true } : {});

  if (sheet) {
    return `
    <div class="product-details-sheet-scroll">
      ${shellHTML}
      ${screenMainHTML}
    </div>`;
  }

  return `${shellHTML}${screenMainHTML}${footerHTML}`;
}

function buildProductDetailsDrawerInnerHTML() {
  return buildProductDetailsHTML({ sheet: true, closeAction: 'close-product-overlay' }) || '';
}

let productDetailsParallaxCleanup = null;

function cleanupProductDetailsParallax() {
  if (!productDetailsParallaxCleanup) return;
  productDetailsParallaxCleanup();
  productDetailsParallaxCleanup = null;
}

function setupProductDetailsParallax() {
  cleanupProductDetailsParallax();

  const scrollEl = document.querySelector('#product-details-overlay .product-details-sheet-scroll');
  const infoBlock = scrollEl?.querySelector('.product-info-block');
  const sheetContent = scrollEl?.querySelector('.screen-content--product-sheet');
  const heroImage = scrollEl?.querySelector('.product-hero--sheet .product-hero-img');
  const saveButton = scrollEl?.querySelector('.product-sheet-actions #save-product-btn');
  if (!scrollEl || !infoBlock || !sheetContent) return;

  const maxLift = 96;
  const scrollRange = 240;
  let rafId = 0;

  const updateParallax = () => {
    rafId = 0;
    const progress = Math.min(scrollEl.scrollTop / scrollRange, 1);
    const lift = Math.round(progress * maxLift);
    sheetContent.style.setProperty('--product-info-parallax-y', `-${lift}px`);

    if (heroImage && saveButton) {
      const heroRect = heroImage.getBoundingClientRect();
      const saveRect = saveButton.getBoundingClientRect();
      const shouldHideHero = saveRect.top <= heroRect.bottom + 20;
      scrollEl.classList.toggle('product-details-sheet-scroll--hide-hero', shouldHideHero);
    }
  };

  const onScroll = () => {
    if (rafId) return;
    rafId = requestAnimationFrame(updateParallax);
  };

  scrollEl.addEventListener('scroll', onScroll, { passive: true });
  updateParallax();

  productDetailsParallaxCleanup = () => {
    scrollEl.removeEventListener('scroll', onScroll);
    if (rafId) cancelAnimationFrame(rafId);
    sheetContent.style.removeProperty('--product-info-parallax-y');
    scrollEl.classList.remove('product-details-sheet-scroll--hide-hero');
  };
}

function renderProductDetailsOverlayMarkup() {
  return `
  <div class="product-details-overlay" id="product-details-overlay" data-action="close-product-details-overlay">
    <div class="product-details-drawer product-details-drawer--figma" role="dialog" aria-modal="true" aria-labelledby="product-details-sheet-title">
      <div class="product-details-handle"></div>
      <div class="product-details-drawer__inner">
        ${buildProductDetailsDrawerInnerHTML()}
      </div>
    </div>
  </div>`;
}

function refreshProductDetailsOverlayIfOpen() {
  if (!state.productOverlayProductId) return;
  const inner = document.querySelector('#product-details-overlay .product-details-drawer__inner');
  if (!inner) return;
  inner.innerHTML = buildProductDetailsDrawerInnerHTML();
  setupProductDetailsParallax();
  requestAnimationFrame(() => setupProductHeroGallery());
}

function openProductDetailsOverlay() {
  const p = state.selectedProduct;
  if (!p) return;
  dismissProductDetailsOverlaySync();
  state.productOverlayProductId = p.id;
  phoneFrame.insertAdjacentHTML('beforeend', renderProductDetailsOverlayMarkup());
  setupProductDetailsParallax();
  requestAnimationFrame(() => setupProductHeroGallery());
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      const el = document.getElementById('product-details-overlay');
      if (el) el.classList.add('open');
    });
  });
}

function closeProductOverlay() {
  state.productOverlayProductId = null;
  cleanupProductDetailsParallax();
  cleanupProductHeroGallery();
  const el = document.getElementById('product-details-overlay');
  if (!el) return;
  el.classList.remove('open');
  setTimeout(() => {
    const still = document.getElementById('product-details-overlay');
    if (still && !still.classList.contains('open')) still.remove();
  }, 280);
}

function dismissProductDetailsOverlaySync() {
  state.productOverlayProductId = null;
  cleanupProductDetailsParallax();
  cleanupProductHeroGallery();
  const el = document.getElementById('product-details-overlay');
  if (el) el.remove();
}

function renderProductDetails() {
  const html = buildProductDetailsHTML({ sheet: false, closeAction: 'back' });
  if (html == null) return renderSearch();
  return html;
}
