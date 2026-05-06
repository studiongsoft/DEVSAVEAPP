/* ============================================
   SCREEN – Cart (full page, same lines as header drawer)
   ============================================ */

function renderCartScreen() {
  const count = getCartItemCount();

  return `
  ${headerHTML(true)}
  <div class="screen-content cart-screen--figma">
    <div class="section-header">
      <h1 class="section-title">Cart</h1>
      <p class="section-subtitle">${count ? `${count} item${count === 1 ? '' : 's'} — status and next steps are shown for each line.` : 'Add products from search, then review everything here.'}</p>
    </div>

    ${count ? `
      <div class="cart-line-list cart-line-list--page" role="list" aria-label="Cart items">
        ${renderCartLinesHTML()}
      </div>
    ` : `
      ${renderEmptyState({
        icon: icons.cart,
        title: 'Your cart is empty',
        subtitle: 'Browse products, add sizes to your cart, then SAVE each item when you are ready.',
        className: 'empty-state-offset',
        actions: [
          { className: 'btn btn-primary', attrs: { 'data-action': 'navigate', 'data-screen': 'search' }, ariaLabel: 'Browse products', label: 'Browse products' },
        ],
      })}
    `}
  </div>`;
}
