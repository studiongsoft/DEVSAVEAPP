# Search Page — Behavioral Specification

## Purpose
Primary discovery flow: text query, quick category chips, structured filters (gender, size, price, location mode/address, radius), validation message, and primary CTA to run search. Results appear on the Results screen, not embedded here.

## Visual reference
See `search.html`. Text placeholders use `{FIELD}` tokens. Mock: `mock.json` → `pages.search` plus entity arrays (`products` used downstream after submit).

## Composes

| Area | Components / atoms |
|------|-------------------|
| Header | `header` fragment (slot) |
| Query | `input-card` styled search line |
| Quick categories | `chip` / filter-opt chips |
| Filter sections | `filter-group` shells with chip rows |
| Footer | `bottom-bar` primary CTA (slot) |

## Page state (`pages.search`)

| Field | Description |
|-------|-------------|
| `searchQuery` | Input value |
| `selectedCategories` | Multi-select quick categories |
| `quickCategoriesExpanded` | Show 4 vs all chips |
| `selectedGenders`, `selectedSizes`, `priceMax` | Filter values (genders multi-select like sizes) |
| `locationMode` | `current` or `address` |
| `address`, `radiusKm` | Location summary inputs |
| `recentSearches` | Suggested history (overlay in prototype) |

## Behaviors (target app)
- Submit validates at least query or category (see validation message).
- Location mode toggles address field enabled state.
- Quick categories “Show more / less” toggles expanded chip list.
- Header location chip and menu open overlays documented under `header` / `user-menu` specs.

## Accessibility
Search input has `aria-label`; quick category chips use `role="group"` with toggle semantics (multi-select); validation region uses `role="alert"`.
