# No connection

## Purpose
Shown when the device has no usable network. User can retry or open cart (locally cached cart lines in the real app).

## Visual reference
`no-connection.html`. Copy uses `{TITLE}` / `{SUBTITLE}` from `mock.json` → `pages.noConnection`.

## Composition
- Header fragment (typically no back on first launch).
- `status-hero` with `status-icon-wrap.no-connection-icon` (80px glyph via shared CSS `::before` + `assets/images/offline-no-connection.svg`).
- Tip list reuses `location-benefits-*` layout for visual parity with Location denied.
- `bottom-bar`: primary **Try again**, secondary **View cart**.

## Behavior (implementation)
- Try again: re-run connectivity check, then resume prior route or search.
- View cart: navigate to cart; some actions may still be limited offline.

## Data
`pages.noConnection`: optional `title`, `subtitle` strings.

## Accessibility
- `aria-label` on primary/secondary actions; hero icon marked `aria-hidden`.
