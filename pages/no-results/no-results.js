/* ============================================
   SCREEN – No Results
   ============================================ */

function renderNoResults() {
  return `
  ${headerHTML(true)}
  <div class="screen-content">
    ${renderEmptyState({
      icon: icons.search,
      title: 'No matching items found nearby',
      subtitle: `We couldn't find "${state.searchQuery || 'your search'}" within ${state.radiusKm} km. Try expanding your search or adjusting your filters.`,
      actions: [
        { id: 'expand-radius-btn', className: 'btn btn-primary', attrs: { 'data-action': 'expand-radius' }, ariaLabel: 'Expand search radius', label: 'Expand search radius' },
        { id: 'see-similar-empty-btn', className: 'btn btn-secondary', attrs: { 'data-action': 'navigate', 'data-screen': 'results' }, ariaLabel: 'See similar items', label: 'See similar items' },
        { id: 'change-filters-btn', className: 'btn btn-ghost btn-sm', attrs: { 'data-action': 'navigate', 'data-screen': 'search' }, ariaLabel: 'Change filters', label: 'Change filters' },
      ],
    })}
  </div>`;
}
