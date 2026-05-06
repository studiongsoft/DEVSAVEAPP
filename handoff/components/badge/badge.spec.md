# Badge — Atom Specification

## Purpose
A small pill-shaped indicator displaying a short status, category, or count. Atomic — used inside other components, never standalone in a layout.

## Visual reference
See `badge.html`. Composition: each variant is a single `<span>` styled by `badge.css`.

## Anatomy
A single inline element with text content and a colored background.

## Variants

| Variant       | Modifier class       | Purpose                                                  |
|---------------|----------------------|----------------------------------------------------------|
| `success`     | `badge--success`     | Positive state ("Open", "In stock", "Confirmed").       |
| `info`        | `badge--info`        | Informational, neutral-positive ("Similar item").        |
| `warning`     | `badge--warning`     | Cautionary state ("Low stock", "Expiring soon").         |
| `error`       | `badge--error`       | Error/rejected state ("Closed", "Rejected").             |
| `pending`     | `badge--pending`     | In-flight or processing state ("Pending").               |
| `brand`       | `badge--brand`       | Promotion of brand-related content ("New", "Featured"). |
| `neutral`     | `badge--neutral`     | De-emphasized state ("Used", "Archived").                |

A badge MUST have exactly one variant modifier. There is no default variant.

## Data shape

```json
{
  "variant": "success" | "info" | "warning" | "error" | "pending" | "brand" | "neutral",
  "label":   "string"
}
```

| Field     | Type                                                                              | Required | Notes                                            |
|-----------|-----------------------------------------------------------------------------------|----------|--------------------------------------------------|
| `variant` | `'success' \| 'info' \| 'warning' \| 'error' \| 'pending' \| 'brand' \| 'neutral'` | yes      | Drives the modifier class.                       |
| `label`   | string                                                                            | yes      | Display text. Should be short — 1-2 words ideal. |

Mock examples for badge usage in context are inlined in each consuming component's spec (see `product-card/product-card.spec.md`, etc.).

## States

The Badge atom has no interactive states. It is non-interactive — does not respond to hover, focus, or press. If you need an interactive pill, use `chip` instead.

## Behavior

None. Badge is purely presentational.

## Accessibility

- Badge content is read inline by screen readers as part of the surrounding context.
- For status badges, the surrounding component should include the badge's meaning in its own accessible name (e.g. the parent card's `aria-label` mentions the status).
- No interactive role. The badge is not focusable.

## Cross-platform notes

### Web
A `<span>` is the correct element. Do not use a `<button>` — Badge is non-interactive.

### React Native
A `<View>` containing a `<Text>` element. Style follows from `tokens.color.semantic.*` and `tokens.color.brand.primary`. The `inline-flex` web layout maps to RN's default flex behavior on a small `<View>`.

```jsx
<View style={[styles.badge, styles[`badge_${variant}`]]}>
  <Text style={styles.badgeText}>{label}</Text>
</View>
```

## Out of scope

- Icon-leading badges (badge with an icon next to the text). If needed, propose `badge--with-icon` as a v1.2 modifier.
- Counter badges (numeric, often on tab indicators). Different concern; would be a separate `count-indicator` atom.
- Removable badges (with a close X). Different concern; would be `tag` not `badge`.
