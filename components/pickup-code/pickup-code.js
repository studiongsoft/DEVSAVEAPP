/* ============================================
   COMPONENT – Pickup Code
   ============================================ */

function renderPickupCode(code) {
  return `
  <div class="pickup-code-block animate-in pickup-code-spacing" id="pickup-code-block">
    <p class="pickup-code-label">Your pickup code</p>
    <div class="pickup-code-value" id="pickup-code-display" aria-label="Pickup code: ${code}">
      ${code}
    </div>
    <div class="barcode-mock" aria-hidden="true" id="barcode-display">
      ${generateBarcodeBars()}
    </div>
    <p class="pickup-code-hint">Show this code to a store associate to collect your item</p>
    ${renderActionButton({
      id: 'copy-code-btn',
      className: 'btn btn-secondary btn-sm copy-code-button',
      attrs: { 'data-action': 'copy-code', 'data-code': code },
      ariaLabel: 'Copy pickup code',
      icon: icons.copy,
      label: 'Copy code',
    })}
  </div>`;
}
