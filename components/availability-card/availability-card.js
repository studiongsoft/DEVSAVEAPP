/* ============================================
   COMPONENT – Availability Card
   ============================================ */

function renderAvailabilityCard({ product, singleStoreOnly, primaryStore }) {
  const availabilityText = singleStoreOnly ? 'Available in 1 store' : `${product.storeCount} stores within 2 km`;

  return `
  <div class="availability-block availability-card" id="avail-block" aria-label="Product availability">
    <div class="availability-card__header">
      <div class="availability-card__title">
        <span class="availability-card__icon">${icons.store}</span>
        <span>Availability</span>
      </div>
      <span class="availability-card__status">${availabilityText}</span>
    </div>

    ${state.selectedSize ? `
    <div class="availability-card__row">
      <span class="availability-card__label">Selected size</span>
      <span class="availability-card__value">Size ${state.selectedSize} · Available at ${Math.min(product.storeCount, 2)} stores</span>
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
    <div class="availability-card__row">
      <span class="availability-card__label">Closest store</span>
      <span class="availability-card__value">${icons.location} ${product.nearestDist} away</span>
    </div>`}
    <p class="availability-card__updated">Updated 12 min ago</p>
  </div>`;
}
