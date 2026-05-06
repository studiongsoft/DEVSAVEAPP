/* ============================================
   SCREEN – No Results
   ============================================ */

function renderNoResults() {
  return `
  ${headerHTML(true)}
  <div class="screen-content no-results-screen">
    ${renderEmptyState({
      icon: '<img class="app-icon" src="assets/icons/vuesax/linear/Property 1=Search.svg" alt="" aria-hidden="true">',
      title: 'No matching items found nearby',
      subtitle: `We couldn't find "${state.searchQuery || 'your search'}" within ${state.radiusKm} km. Try expanding your search or adjusting your filters.`,
    })}
    <div class="gap-spacer"></div>
  </div>
  ${renderBottomBar([
    {
      id: 'expand-radius-btn',
      className: 'btn btn-primary button button--primary button--lg button--block',
      attrs: { 'data-action': 'expand-radius' },
      ariaLabel: 'Expand search radius',
      label: 'Expand search radius',
    },
    {
      id: 'see-similar-empty-btn',
      className: 'btn btn-secondary button button--secondary button--lg button--block',
      attrs: { 'data-action': 'navigate', 'data-screen': 'results' },
      ariaLabel: 'See similar items',
      label: 'See similar items',
    },
    {
      id: 'change-filters-btn',
      className: 'auth-switch-link',
      attrs: { 'data-action': 'navigate', 'data-screen': 'search' },
      ariaLabel: 'Change filters',
      label: 'Change filters',
    },
  ])}`;
}
