/* ============================================
   SCREEN – Location Denied
   ============================================ */

function renderLocationDenied() {
  return `
  ${headerHTML(false)}
  <div class="screen-content">
    <div class="status-hero animate-in">
      <div class="status-icon-wrap" style="background:var(--ink-100);">
        <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="var(--ink-500)" stroke-width="1.8">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
          <circle cx="12" cy="10" r="3"/>
          <path d="m2 2 20 20" stroke-width="2"/>
        </svg>
      </div>
      <h1 class="status-title">Location access needed</h1>
      <p class="status-subtitle">To find items near you, Save needs access to your location. Your location is only used to show relevant nearby stores.</p>
    </div>

    <div style="padding:0 20px;" class="animate-in animate-in-delay-1">
      <div style="background:var(--ink-50);border-radius:var(--radius-lg);padding:20px;display:flex;flex-direction:column;gap:12px;">
        ${['Find items within walking distance', 'See accurate store distances', 'Get directions to your chosen store'].map(b => `
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="width:32px;height:32px;border-radius:50%;background:var(--success-light);display:flex;align-items:center;justify-content:center;color:var(--success);flex-shrink:0;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m4.5 12.75 6 6 9-13.5"/></svg>
            </div>
            <span style="font-size:14px;color:var(--ink-700);">${b}</span>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="gap-spacer"></div>
  </div>

  <div class="bottom-bar animate-in">
    <button class="btn btn-primary" id="enable-location-btn" onclick="enableLocation()" aria-label="Enable location">
      ${icons.location}
      Enable location
    </button>
    <button class="btn btn-ghost btn-sm" id="search-by-city-btn" onclick="navigate('search')" aria-label="Search by city instead">
      Search by city instead
    </button>
  </div>`;
}
