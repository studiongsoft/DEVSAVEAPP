# Results

## Purpose
Displays filtered product results with active filter chips, sort, list/grid toggle, and segregated exact vs similar rows.

## Mock
- `pages.results` in `mock.json` — `productIds`, `query`, `viewMode`, `sort`, `radiusKm` from navigation context.

## Composition
- Header with back affordance.
- `product-feed` lists composed of `product-card` instances.

## Behavior
Sort and view mode are persisted in app state in the prototype; spec mirrors expected platform behavior.
