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
    <p class="size-chart-panel__intro">Letter sizes to US / UK / EU (women’s general — check the brand for exact fit).</p>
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
      <div class="size-chart-panel__header">
        <h2 id="size-chart-title" class="size-chart-panel__title">Size chart</h2>
        <button type="button" class="icon-btn" data-action="close-size-chart" aria-label="Close size chart">${icons.xmark}</button>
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

/**
 * @param {{ sheet?: boolean, closeAction?: string }} options
 * @returns {string|null} Full-screen markup, or scroll+footer inner markup when sheet=true
 */
function buildProductDetailsHTML(options = {}) {
  const sheet = !!options.sheet;
  const closeAction = options.closeAction || (sheet ? 'close-product-overlay' : 'back');
  const p = state.selectedProduct;
  if (!p) return null;

  const imageSrc = p.imageSrc || (p.id === 'p1' ? 'assets/images/black_dress.png' : '');
  const singleStoreOnly = p.storeCount === 1;
  const primaryStore = STORE_LIST.find(s => s.chain.toLowerCase() === p.brand.toLowerCase()) || STORE_LIST[0];
  const productOffers = getProductOffers(p);
  const showSizeChartLink = p.gender === 'Women' || !p.gender;

  const heroClasses = [
    sheet ? 'product-hero product-hero--sheet' : 'product-hero',
    imageSrc ? '' : getProductBgClass(p.imgType),
  ].filter(Boolean).join(' ');

  const closeLabel = sheet ? 'Close product' : 'Go back';

  const shellHTML = `
  <div class="relative-shell">
    <div class="${heroClasses}">
      ${imageSrc
        ? `<img src="${imageSrc}" alt="${p.name}" class="product-hero-img">`
        : `<div class="hero-placeholder">
             <span class="hero-placeholder-emoji">${getProductEmoji(p.imgType)}</span>
           </div>`
      }
      <div class="product-hero-gradient"></div>
      <header class="app-header transparent transparent-header-layer">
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

  const screenMainHTML = `
  <div class="screen-content${sheet ? ' screen-content--product-sheet' : ''}">
    <div class="product-info-block">
      <div class="product-brand-line">${p.brand}</div>
      <h1 class="product-title"${titleId}>${p.name}</h1>
      <div class="product-price-main">$${p.price}</div>
      <p class="product-description" id="product-desc">
        ${p.description.slice(0, 100)}...
        <button class="read-more-btn" data-action="expand-desc" id="read-more-btn">Read more</button>
      </p>
    </div>

    <div class="surface-divider"></div>

    <div class="filter-group">
      <p class="filter-label">Color</p>
      <div class="color-selector" role="group" aria-label="Select color">
        ${p.colors.map((c, i) => `
          <button
            class="color-swatch ${getColorSwatchClass(c)}${state.selectedColor === c ? ' selected' : ''}"
            data-action="select-color"
            data-color="${c}"
            aria-label="Color ${c}" aria-pressed="${state.selectedColor === c}"
            id="color-${i}">
          </button>
        `).join('')}
      </div>
    </div>

    <div class="filter-group">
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

    ${renderAvailabilityCard({ product: p, singleStoreOnly, primaryStore })}

    ${productOffers.length ? `
    <div class="section-block section-block--bordered">
      <p class="section-heading">Special offer for ${p.brand}</p>
      <p class="section-copy">Available with this brand</p>
    </div>
    <div class="stack-list" role="list" aria-label="${p.brand} offers">
      ${productOffers.map(o => renderOfferCard(o)).join('')}
    </div>
    ` : ''}

    <div class="gap-spacer"></div>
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
      icon: icons.cart,
      label: state.activeCartLineId ? 'Update cart line' : 'Add to cart',
    },
  ], sheet ? { row: true } : {});

  if (sheet) {
    return `
    <div class="product-details-sheet-scroll">
      ${shellHTML}
      ${screenMainHTML}
    </div>
    <div class="product-details-sheet-footer">
      ${footerHTML}
    </div>`;
  }

  return `${shellHTML}${screenMainHTML}${footerHTML}`;
}

function buildProductDetailsDrawerInnerHTML() {
  return buildProductDetailsHTML({ sheet: true, closeAction: 'close-product-overlay' }) || '';
}

function renderProductDetailsOverlayMarkup() {
  return `
  <div class="product-details-overlay" id="product-details-overlay" data-action="close-product-details-overlay">
    <div class="product-details-drawer" role="dialog" aria-modal="true" aria-labelledby="product-details-sheet-title">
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
}

function openProductDetailsOverlay() {
  const p = state.selectedProduct;
  if (!p) return;
  dismissProductDetailsOverlaySync();
  state.productOverlayProductId = p.id;
  phoneFrame.insertAdjacentHTML('beforeend', renderProductDetailsOverlayMarkup());
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      const el = document.getElementById('product-details-overlay');
      if (el) el.classList.add('open');
    });
  });
}

function closeProductOverlay() {
  state.productOverlayProductId = null;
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
  const el = document.getElementById('product-details-overlay');
  if (el) el.remove();
}

function renderProductDetails() {
  const html = buildProductDetailsHTML({ sheet: false, closeAction: 'back' });
  if (html == null) return renderSearch();
  return html;
}
