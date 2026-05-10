# ProductCard — Results feed (primary)

## Purpose
Rich card for **Search results** (list and 2-column grid): image with optional overlay copy, **vertical size rail** on the image, color swatches, SAVE / add actions, and a footer stack for grid mode.

## Visual reference
`product-card.html` documents the **`product-card--feed`** structure used when the feed shows **many items** (prototype `renderProductCard`). Legacy simple grid card markup was removed; historical versions live in git.

## Anatomy (feed)
1. **`product-card__feed-media-wrap` / `product-card__media--feed`** — 4:5 media area.
2. **`product-card__list-overlay`** — brand, title, price + swatches + store meta (visible in **list** feed; hidden in `.product-feed--grid` via CSS).
3. **`product-card__media-hit`** — full-bleed hit target for “open details”.
4. **`product-card__media-chrome`**
   - **`product-card__size-rail`** — scrollable column of **`product-card__rail-size`** buttons (XS …) with chevrons; **list**: frosted pill with larger inset (`spacing-2xl`); **grid**: compact rail top-left (`spacing-xs`), matching the Design prototype.
   - **`product-card__feed-actions`** — SAVE (`reserve.svg`) and add-to-cart (`add.svg`). Hidden in **grid** (footer/header use `product-card__grid-save` / `product-card__grid-add`); shown in **list**.
5. **`product-card__feed-footer`** — grid footer: heading row (`product-card__grid-heading` with **`product-card__grid-add`**), title, **`product-card__feed-price-now`** (no match-% row in grid; same as Design handoff), swatches, **`product-card__grid-bottom`** (meta + grid SAVE).

## Data shape (extends bundle `products[]`)
| Field | Notes |
|-------|--------|
| `sizes` | string[] — rendered in rail order. |
| `colors` | hex or tokens — swatches use shared `color-swatch--*` classes in handoff (no inline `style`). |
| `matchPercent` / `matchType` | Drive **`product-card__feed-match-pct`** and `--similar` modifier. |
| `storeCount`, `nearestDist` | **`product-card__feed-meta`**. |

## States
- Size: **`product-card__rail-size--selected`** on active size.
- Color: **`product-card__feed-swatch--selected`**.
- Swatch overflow: **`product-card__feed-swatch--more`** (implementation toggles expanded list).

## Behavior
Prototype wires `data-action` / `data-product-id` on interactive nodes; handoff strips those per contract — see **component specs** + **`pages/results/results.spec.md`** for consumer events.

## Accessibility
- Rail: `aria-label="Choose size"`; each size `aria-pressed`.
- Swatches: `role="group"` + per-swatch `aria-label`.
- Media hit: descriptive `aria-label` including product name.
