# Search Page — Behavioral Specification

## Purpose
Lets the user filter products by category and view a grid of matching results. Tapping a product opens its detail page. Tapping the favorite icon toggles its saved state without leaving Search.

## Visual reference
See `search.html`. Field placeholders use `{FIELD_NAME}`. Mock data lives in the bundle's root `mock.json` — page-level data under `pages.search`, product entities under `products` (referenced by id from `pages.search.results`).

## Composes (components used by this page)

| Component       | Used in slot                | Why                                                  |
|-----------------|-----------------------------|------------------------------------------------------|
| `chip`          | `.search-page__chips`       | Category filter buttons.                              |
| `product-card`  | `.search-page__grid`        | One per result entry; rendered foreach product.       |

## Anatomy

The page is a vertical flow with three regions, top-to-bottom:
1. **Header** (`__header`) — page title and subtitle.
2. **Filters** (`__filters`) — a horizontally scrollable row of Chip atoms.
3. **Results** (`__results`) — a 2-column grid of ProductCard components.

## Page state

| State            | Description                                                        |
|------------------|--------------------------------------------------------------------|
| `query`          | Current search query (may be empty initially).                    |
| `activeCategory` | Which filter chip is selected. Default: `'all'`.                  |
| `results`        | Array of products matching `query` and `activeCategory`.          |
| `isLoading`      | True while results are being fetched.                              |
| `error`          | Optional error message if results failed to load.                  |

## Behaviors

### Filter chip selection
- Tapping a chip sets `activeCategory` to that chip's `value` and re-fetches/re-filters results.
- Single-select: only one chip active at a time. The page logic enforces mutual exclusion — Chip itself is independent.
- The active chip uses Chip's `--active` modifier (handled by the atom).

### Product card tap
- Tapping a card (excluding its favorite IconButton) navigates to the product detail screen.
- Web: `router.push(...)`. RN: `navigation.navigate('ProductDetails', { productId })`.

### Favorite toggle
- Tapping a card's favorite IconButton toggles `isFav` for that product.
- Optimistic UI: update immediately, sync to server in background.
- Must NOT navigate away from Search.

### Empty state
- If `results.length === 0` after a search completes, render a `NoResults` component (separate spec) where the grid would be.
- Header and filters remain visible.

### Loading state
- While `isLoading === true`, render 4 skeleton ProductCards in place of real results.
- Header and filters remain visible and interactive.

## Navigation context

| Coming from     | Navigation type                                                |
|-----------------|----------------------------------------------------------------|
| App launch      | Default home screen. Bottom-tab anchor.                         |
| Product detail  | Back navigation (slide-right on RN, browser back on web).       |
| Other tab       | Tab switch — instant.                                           |

## Animations (React Native specific)

These describe behavior that the static HTML cannot show. Web typically does not need explicit transitions for these.

### Filter chip selection
- Active state change: instant. Subtle press feedback on Chip itself (scale 0.96 → 1.0 over `motion.durationMs.fast` (150ms) standard easing).

### Card entrance
- On first render of results: cards stagger-fade in. Opacity 0 → 1 over `motion.durationMs.base` (250ms) standard easing, with `motion.durationMs.stagger` (30ms) delay between cards. Cap stagger at 8 cards.
- On subsequent re-renders (filter change): instant render, no stagger.

### Favorite tap feedback
- Heart icon scales 1.0 → 1.3 → 1.0 over `motion.durationMs.spring` (350ms) with spring easing on tap.
- Animation lives on the icon only, not the card.

### Card press feedback
- On press-in: scale 1.0 → 0.98 over `motion.durationMs.tap` (100ms) standard easing.
- On release without cancellation: scale back to 1.0 over `motion.durationMs.fast` (150ms) standard easing.
- Web does not need this — hover/lift covers it.

### Page entrance
- When the page mounts (e.g. coming from a different tab): content fades from opacity 0 → 1 over `motion.durationMs.base` (250ms) standard easing.
- No slide animation at the page level — the navigator handles that.

## Gestures (React Native specific)

| Gesture                   | Behavior                                                         |
|---------------------------|------------------------------------------------------------------|
| Vertical scroll           | Native scroll on results grid. Header and chips scroll with content. |
| Horizontal scroll on chips | Chip row scrolls horizontally on overflow. Vertical scroll unaffected. |
| Pull to refresh           | Reloads results. Default platform indicator (`<RefreshControl>`). |
| Long-press on card        | No action. Reserved for future "quick preview".                  |

## Platform behaviors

### Status bar
- iOS: dark content (light background).
- Android: light icons on a transparent status bar.

### Keyboard handling
- No keyboard interaction on this page in v1.0. If a search input is added, use `KeyboardAvoidingView` (iOS) and `windowSoftInputMode="adjustResize"` (Android).

### Safe area
- Top: respect notch / dynamic island via `SafeAreaView`.
- Bottom: leave room for the bottom tab bar.

## Accessibility

- Page landmarks: `<main>` for the container, `<header>` for the header, `<section>` for filters and results.
- Filter chip group: `role="radiogroup"` (single-select). Each chip uses `role="radio"` and `aria-checked`.
- Results grid: `role="list"`. Each ProductCard is `role="listitem"`.
- Screen reader: announce filter changes and result count updates.

## Out of scope

- Search query syntax and matching algorithm (server concern).
- Caching strategy for results (dev concern).
- Analytics events fired on filter change or card tap (dev + product concern).
- Pagination strategy if results exceed initial fetch (dev concern; default to "show all" until specified).
