# Header

## Purpose
Top app chrome: brand, search location summary, cart entry, and application menu.

## Anatomy
- `header.app-header`
- `button.header-logo` — navigates home (behavior in target app).
- `button.location-chip` — opens location / radius editor (overlay in prototype).
- `button.header-cart-btn` — opens cart screen or drawer.
- trailing `button.icon-btn` — opens user menu drawer.

## Data
- `LOCATION_LABEL` — short text from page context (e.g. city or truncated address).

## Behavior (target implementation)
- Location label updates when `pages.search` (or global app state) changes address/mode/radius.
- Cart badge shows aggregate quantity when non-zero (prototype shows count in `aria-label`).
- Back variant: parent passes `app-header--back` and leading back control (see results / inner screens).

## Accessibility
- All icon-only controls have descriptive `aria-label` values.

## Out of scope
- Routing, overlay markup for location picker and user menu (separate fragments / specs).
