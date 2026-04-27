/* ============================================
   COMPONENT – Product Card
   ============================================ */

function renderProductCard(product) {
  const imageSrc = product.imageSrc || (product.id === 'p1' ? 'images/black_dress.png' : '');
  const isCsv = isCsvProduct(product);
  const offer = getPrimaryProductOffer(product);
  return `
  <div class="product-card" id="product-card-${product.id}"
       onclick="openProduct('${product.id}')"
       role="listitem"
       aria-label="${product.name} by ${product.brand}, $${product.price}">
    ${imageSrc
      ? `<img
          src="${imageSrc}"
          alt="${product.name}"
          class="product-card-img"
          onerror="this.parentNode.replaceChild(createProductPlaceholder('${product.imgType}'), this)"
        >`
      : `<div class="product-card-img-placeholder" style="background:${getProductGradient(product.imgType)};">
           <span style="font-size:48px;">${getProductEmoji(product.imgType)}</span>
         </div>`
    }
    <div class="product-card-badge">
      <span class="badge ${product.matchType === 'exact' ? 'badge-exact' : 'badge-similar'}">
        ${product.matchType === 'exact' ? 'Exact match' : 'Similar item'}
      </span>
    </div>
    <div class="product-card-body">
      <div class="product-card-brand">${product.brand}</div>
      <div class="product-card-name">${product.name}</div>
      <div class="product-card-price">$${product.price}</div>
      ${offer ? `
      <div class="product-card-offer">
        <strong>${offer.discount}</strong> ${offer.discountType} available
      </div>
      ` : ''}
      <div class="product-card-meta">
        <div class="product-card-stores">
          ${icons.store}
          ${product.storeCount} stores · ${product.nearestDist}
        </div>
        ${isCsv ? `
        <button class="product-card-fav disabled"
                id="fav-btn-${product.id}"
                onclick="toggleFav(event, '${product.id}')"
                aria-label="Saving unavailable for this item">
          ${icons.store}
        </button>` : `
        <button class="product-card-fav${product.isFav ? ' active' : ''}"
                id="fav-btn-${product.id}"
                onclick="toggleFav(event, '${product.id}')"
                aria-label="${product.isFav ? 'Remove from favorites' : 'Add to favorites'}">
          ${product.isFav ? icons.heartFilled : icons.heart}
        </button>`}
      </div>
    </div>
  </div>`;
}
