# ProductCard — Component Specification

## Purpose
Displays a single product in a search-results grid. Tapping the card opens the product detail screen. The favorite button toggles the product's saved state without leaving the screen.

## Visual reference
See `product-card.html`. Field placeholders use `{FIELD_NAME}`. Mock data lives in the bundle's root `mock.json` under the `products` array.

## Composes (atoms used by this component)

| Atom          | Used in slot                | Why                                                    |
|---------------|-----------------------------|--------------------------------------------------------|
| `badge`       | `.product-card__badges`     | One or more match-type indicators on the image.        |
| `icon-button` | `.product-card__meta`       | Favorite toggle button.                                |

## Anatomy

A vertical card with two regions, top-to-bottom:
1. **Media** (`__media`) — product image (3:4 aspect ratio) with badges overlaid in the top-left corner via the `__badges` slot container.
2. **Body** (`__body`) — brand, name, price, and a meta row containing store info and the favorite IconButton.

## Variants

The card has no top-level variants. Variation is expressed through the badge slots and the favorite button's state:

- An `exact` match shows a Badge with `variant="success"`, label `"Exact match"`.
- A `similar` match shows a Badge with `variant="info"`, label `"Similar item"`.
- A `csvOnly` listing adds a second Badge with `variant="info"`, label `"CSV only"`, and disables the favorite IconButton (`disabled=true`, icon=`block`).
- A favorited product uses the IconButton's `active=true` state with icon=`heart-filled`.

## Data shape

```json
{
  "id":          "string",
  "imageSrc":    "string (URL)",
  "brand":       "string",
  "name":        "string",
  "price":       number,
  "storeCount":  number,
  "nearestDist": "string (display-ready)",
  "matchType":   "exact" | "similar",
  "isCsvOnly":   boolean,
  "isFav":       boolean
}
```

| Field         | Type                       | Required | Notes                                              |
|---------------|----------------------------|----------|----------------------------------------------------|
| `id`          | string                     | yes      | Stable identifier.                                 |
| `imageSrc`    | string (URL)               | yes      | Image source.                                      |
| `brand`       | string                     | yes      | Rendered uppercase via CSS.                        |
| `name`        | string                     | yes      | Clamped to 2 lines.                                |
| `price`       | number                     | yes      | Display formatted with currency by the consumer.   |
| `storeCount`  | number                     | yes      | Number of stores carrying this product.            |
| `nearestDist` | string                     | yes      | Pre-formatted distance (e.g. `"300m"`).            |
| `matchType`   | `'exact' \| 'similar'`      | yes      | Drives the primary badge slot.                     |
| `isCsvOnly`   | boolean                    | no       | Adds CSV badge slot, disables favorite. Default false. |
| `isFav`       | boolean                    | yes      | Drives favorite IconButton's active state.         |

See the bundle root `mock.json` (`products` array) for examples covering all variant combinations.

## States

| State    | Trigger                       | Visual change                                            |
|----------|-------------------------------|----------------------------------------------------------|
| Default  | —                             | As shown in `product-card.html` first variant.           |
| Hover    | Pointer over (web)             | Lift 2px (carve-out — see CSS), shadow upgrades sm → md. |
| Pressed  | Mouse/touch down               | Same as hover.                                           |
| Favorited | `isFav === true`             | IconButton shows active state (heart-filled, brand color). |
| CSV-only | `isCsvOnly === true`          | Second badge appears; favorite IconButton disabled.      |

## Behavior

- Card body triggers `onPress` (open product detail).
- IconButton triggers `onToggleFav` independently.
- IconButton press must NOT bubble to card press.
- For CSV-only products, IconButton is disabled — `onToggleFav` does not fire.

## Accessibility

- Card root: `role="listitem"` when in a list.
- Card accessible name: `"{name} by {brand}, ${price}"` — for CSV-only, append `", CSV listing only"`.
- IconButton uses its own `aria-label` (set via the slot) — the consuming component supplies the appropriate label per state ("Add to favorites" / "Remove from favorites" / "CSV item cannot be saved").
- Touch target: full card. IconButton: 28×28 visual; tap area expanded to 44pt on RN via `hitSlop`.
- Keyboard: card `tabindex="0"`; IconButton naturally focusable as `<button>`. Both activate on Enter/Space.

## Animation

- Card hover/press: `var(--transition-fast)` on transform + shadow.
- Favorite IconButton bounce on tap (RN polish, optional): scale 1.0 → 1.3 → 1.0 over `motion.durationMs.spring` (350ms) with spring easing. Implement when budget allows. Web does not need this — hover transition on the IconButton covers it.

## Cross-platform notes

### Web (React)
```jsx
<article
  className="product-card"
  role="listitem"
  tabIndex={0}
  aria-label={`${name} by ${brand}, $${price}${isCsvOnly ? ', CSV listing only' : ''}`}
  onClick={onPress}
>
  <div className="product-card__media">
    <img className="product-card__img" src={imageSrc} alt={name} />
    <div className="product-card__badges">
      <Badge variant={matchType === 'exact' ? 'success' : 'info'} label={matchType === 'exact' ? 'Exact match' : 'Similar item'} />
      {isCsvOnly && <Badge variant="info" label="CSV only" />}
    </div>
  </div>
  <div className="product-card__body">
    <div className="product-card__brand">{brand}</div>
    <div className="product-card__name">{name}</div>
    <div className="product-card__price">${price}</div>
    <div className="product-card__meta">
      <div className="product-card__stores">{storeCount} stores · {nearestDist}</div>
      <IconButton
        variant="ghost"
        size="sm"
        icon={isFav ? 'heart-filled' : isCsvOnly ? 'block' : 'heart'}
        ariaLabel={isCsvOnly ? 'CSV item cannot be saved' : isFav ? 'Remove from favorites' : 'Add to favorites'}
        active={isFav}
        disabled={isCsvOnly}
        onClick={(e) => { e.stopPropagation(); onToggleFav(); }}
      />
    </div>
  </div>
</article>
```

### React Native
Card root is `<Pressable>`. IconButton is a nested `<Pressable>` — RN handles event isolation per Pressable, no manual `stopPropagation` needed.

## Out of scope

- Search match algorithm (server concern).
- Persistence of favorites (consumer concern).
- Detail screen the card opens to (separate spec).
- Skeleton/loading states (parent list concern).
