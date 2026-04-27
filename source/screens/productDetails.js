/* ============================================
   SCREEN – Product Details
   ============================================ */

function renderProductDetails() {
  const p = state.selectedProduct;
  if (!p) return renderSearch();
  const imageSrc = p.imageSrc || (p.id === 'p1' ? 'images/black_dress.png' : '');
  const singleStoreOnly = p.storeCount === 1;
  const isCsv = isCsvProduct(p);
  const primaryStore = STORE_LIST.find(s => s.chain.toLowerCase() === p.brand.toLowerCase()) || STORE_LIST[0];
  const productOffers = getProductOffers(p);

  return `
  <div style="position:relative;">
    <div class="product-hero" style="${imageSrc ? '' : `background:${getProductGradient(p.imgType)};`}">
      ${imageSrc
        ? `<img src="${imageSrc}" alt="${p.name}" class="product-hero-img" onerror="this.style.display='none'">`
        : `<div style="display:flex;align-items:center;justify-content:center;height:100%;">
             <span style="font-size:100px;">${getProductEmoji(p.imgType)}</span>
           </div>`
      }
      <div class="product-hero-gradient"></div>
      <!-- Overlay header -->
      <header class="app-header transparent" style="z-index:5;">
        <div style="display:flex;align-items:center;gap:8px;">
          <button class="icon-btn header-back"
                  style="background:rgba(255,255,255,0.9);backdrop-filter:blur(8px);"
                  onclick="goBack()" aria-label="Go back" id="back-btn-details">
            ${icons.back}
          </button>
        </div>
        <div class="header-actions">
          ${isCsv ? '' : `
          <button class="hero-fav-btn${p.isFav ? ' active' : ''}"
                  id="hero-fav-btn"
                  onclick="toggleFav(event, '${p.id}')"
                  aria-label="${p.isFav ? 'Remove from favorites' : 'Save to favorites'}">
            ${p.isFav ? icons.heartFilled : icons.heart}
          </button>
          `}
        </div>
      </header>
    </div>
  </div>

  <div class="screen-content">
    <!-- Product Info -->
    <div class="product-info-block">
      <div class="product-brand-line">${p.brand}</div>
      <h1 class="product-title">${p.name}</h1>
      <div class="product-price-main">$${p.price}</div>
      <p class="product-description" id="product-desc">
        ${p.description.slice(0, 100)}...
        <button class="read-more-btn" onclick="expandDesc()" id="read-more-btn">Read more</button>
      </p>
    </div>

    <div style="height:1px;background:var(--ink-100);margin:0 20px;"></div>

    <!-- Color Selection -->
    <div class="filter-group">
      <p class="filter-label">Color</p>
      <div class="color-selector" role="group" aria-label="Select color">
        ${p.colors.map((c, i) => `
          <button
            class="color-swatch${state.selectedColor === c ? ' selected' : ''}"
            style="background:${c};"
            onclick="selectColor('${c}')"
            aria-label="Color ${c}" aria-pressed="${state.selectedColor === c}"
            id="color-${i}">
          </button>
        `).join('')}
      </div>
    </div>

    <!-- Size Selection -->
    <div class="filter-group">
      <p class="filter-label">Size <span style="color:var(--save-red);">*</span></p>
      <div class="size-selector" role="group" aria-label="Select size">
        ${p.sizes.map(s => `
          <button
            class="size-opt${state.selectedSize === s ? ' selected' : ''}"
            onclick="selectSize('${s}')"
            aria-label="Size ${s}" aria-pressed="${state.selectedSize === s}"
            id="size-opt-${s}">
            ${s}
          </button>
        `).join('')}
      </div>
      ${!state.selectedSize ? `
        <p style="font-size:12px;color:var(--ink-300);margin-top:8px;" id="size-hint">
          Select your size to check store availability
        </p>
      ` : ''}
    </div>

    <!-- Availability Block -->
    <div class="availability-block" id="avail-block">
      <div class="avail-row">
        <span class="avail-label">${icons.store} Availability</span>
        <span class="avail-value" style="color:var(--success);">
          ${isCsv ? `${p.storeCount} nearby stores listed` : (singleStoreOnly ? 'Available in 1 store' : `${p.storeCount} stores within 2 km`)}
        </span>
      </div>
      ${state.selectedSize && !isCsv ? `
      <div class="avail-row">
        <span class="avail-label">📐 Size ${state.selectedSize}</span>
        <span class="avail-value">Available at ${Math.min(p.storeCount, 2)} stores</span>
      </div>` : ''}
      ${singleStoreOnly ? `
      <div class="single-store-preview">
        <p class="single-store-title">Store details</p>
        <div class="single-store-name">${primaryStore.name}</div>
        <div class="single-store-address">${primaryStore.address}</div>
        <div class="single-store-meta">
          <span>${icons.location} ${primaryStore.distance} away</span>
          <span>${primaryStore.open ? '● Open now' : '✕ Closed'}</span>
        </div>
      </div>
      ` : `
      <div class="avail-row">
        <span class="avail-label">${icons.location} Closest store</span>
        <span class="avail-value">${p.nearestDist} away</span>
      </div>`}
      <p class="avail-updated">${isCsv ? 'Updated from store listing' : 'Updated 12 min ago'}</p>
    </div>

    ${productOffers.length ? `
    <div style="padding:18px 20px 8px;border-top:1px solid var(--ink-100);margin-top:8px;">
      <p style="font-size:16px;font-weight:700;color:var(--ink-900);margin-bottom:4px;">Special offer for ${p.brand}</p>
      <p style="font-size:13px;color:var(--ink-400);">Available with this brand</p>
    </div>
    <div style="padding:0 20px;display:flex;flex-direction:column;gap:10px;" role="list" aria-label="${p.brand} offers">
      ${productOffers.map(o => renderOfferCard(o)).join('')}
    </div>
    ` : ''}

    <div class="gap-spacer"></div>
  </div>

  <div class="bottom-bar">
    ${isCsv ? `
    <button
      class="btn btn-primary"
      id="view-nearby-stores-btn"
      onclick="navigate('chooseStore')"
      aria-label="View nearby stores">
      ${icons.store}
      View nearby stores
    </button>
    <button class="btn btn-ghost btn-sm disabled" onclick="toggleFav(event, '${p.id}')" id="save-fav-btn" aria-label="Saving unavailable for this item">
      ${icons.heart}
      Saving unavailable for this item
    </button>
    ` : `
    <button
      class="btn btn-primary${!state.selectedSize ? ' disabled' : ''}"
      id="choose-store-btn"
      onclick="${state.selectedSize ? (singleStoreOnly ? "startReservationFlow('singleStore')" : "startReservationFlow('chooseStore')") : 'showSizeRequired()'}"
      ${!state.selectedSize ? 'aria-disabled="true"' : ''}
      aria-label="Choose store to reserve">
      ${icons.store}
      ${singleStoreOnly ? 'Reserve at this store' : 'Choose store to reserve'}
    </button>
    <button class="btn btn-ghost btn-sm" onclick="toggleFav(event, '${p.id}')" id="save-fav-btn" aria-label="Save to favorites">
      ${icons.heart}
      ${p.isFav ? 'Saved to favorites' : 'Save to favorites'}
    </button>
    `}
  </div>`;
}
