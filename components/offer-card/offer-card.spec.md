# OfferCard — Component Specification

## Purpose
Displays a single discount offer in a list. Tapping the card opens the offer detail screen.

## Visual reference
See `offer-card.html`. Field placeholders use `{FIELD_NAME}`. Mock data lives in the bundle's root `mock.json` under the `offers` array.

## Composes (atoms used by this component)

| Atom    | Used in slot           | Why                                                    |
|---------|------------------------|--------------------------------------------------------|
| `badge` | `.offer-card__meta`    | Status indicator (`New` / `Used`).                     |

## Anatomy

A horizontal flex layout with three regions, left-to-right:
1. **Discount** (`__discount`) — large discount value with a unit label, on a tinted background.
2. **Info** (`__info`) — store name and expiration date.
3. **Meta** (`__meta`) — brand text and a Badge atom indicating status.

## Variants

| Variant | Modifier class      | Visual                                                     |
|---------|---------------------|------------------------------------------------------------|
| Default | `offer-card`        | Standard appearance.                                        |
| Used    | `offer-card--used`  | 60% opacity, no hover lift.                                 |

The variant also drives the badge slot's content: `success` variant + "New" label by default; `neutral` variant + "Used" label for the used variant.

## Data shape

```json
{
  "id":            "string",
  "discount":      "string (display-ready, e.g. '20%' or '$25')",
  "discountLabel": "string ('OFF', 'BACK', etc.)",
  "store":         "string",
  "validUntil":    "string (display-ready date)",
  "brand":         "string (uppercase brand text for meta region)",
  "status":        "new" | "used"
}
```

| Field           | Type                    | Required | Notes                                              |
|-----------------|-------------------------|----------|----------------------------------------------------|
| `id`            | string                  | yes      | Stable identifier for the offer.                   |
| `discount`      | string                  | yes      | Studio decides exact format.                       |
| `discountLabel` | string                  | yes      | Defaults to `"OFF"`.                               |
| `store`         | string                  | yes      | Store display name.                                |
| `validUntil`    | string                  | yes      | Pre-formatted by consumer.                         |
| `brand`         | string                  | yes      | Brand text in meta region.                         |
| `status`        | `'new' \| 'used'`        | yes      | Drives the card variant and the badge slot.        |

See the bundle root `mock.json` (`offers` array) for example data covering both variants.

## States

| State    | Trigger                | Visual change                                          |
|----------|------------------------|--------------------------------------------------------|
| Default  | —                      | As shown in `offer-card.html` default variant.         |
| Hover    | Pointer over (web)      | Lift 2px (carve-out — see CSS), shadow upgrades sm → md. |
| Used     | `status === 'used'`    | 60% opacity; no hover lift; badge changes to neutral. |

## Behavior

- The whole card is interactive — entire card area triggers `onPress`.
- Used offers remain pressable so the user can review them.
- Activation: web — click + Enter/Space when focused. RN — `<Pressable>`.

## Accessibility

- Role: `listitem` when in a list of offers.
- `tabindex="0"` on web for keyboard activation.
- Accessible name: `"{discount} discount at {store}"`. For used offers, append `", used"`.
- Touch target: full card.

## Animation

- Hover/press transition: `var(--transition-fast)` on transform and shadow.
- No entrance animation at component level — handled by parent list.

## Cross-platform notes

### Web (React)
```jsx
<article
  className={`offer-card ${status === 'used' ? 'offer-card--used' : ''}`}
  role="listitem"
  tabIndex={0}
  aria-label={`${discount} discount at ${store}${status === 'used' ? ', used' : ''}`}
  onClick={onPress}
  onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onPress()}
>
  <div className="offer-card__discount">
    <div className="offer-card__discount-value">{discount}</div>
    <div className="offer-card__discount-label">{discountLabel}</div>
  </div>
  <div className="offer-card__info">
    <div className="offer-card__store">{store}</div>
    <div className="offer-card__expires">Expires: {validUntil}</div>
  </div>
  <div className="offer-card__meta">
    <div className="offer-card__brand">{brand}</div>
    <Badge
      variant={status === 'used' ? 'neutral' : 'success'}
      label={status === 'used' ? 'Used' : 'New'}
    />
  </div>
</article>
```

### React Native
Wrap card root in `<Pressable>`. Replace `<div>`s with `<View>`s and text containers with `<Text>`. Compose `<Badge>` from the RN atom.

## Out of scope

- Wiring of `onPress` to navigation.
- Persistence and lifecycle of offer status changes.
- Offer expiration auto-update logic.
- Empty/loading states for offer lists (parent screen concern).
