# IconButton — Atom Specification

## Purpose
A circular button containing only an icon. Used for toolbar actions, header controls, and toggleable indicators (favorite, mute, etc).

## Visual reference
See `icon-button.html`.

## Anatomy
A `<button>` with a single child `<span class="icon-button__icon">` containing the icon SVG.

## Variants

| Variant     | Modifier class           | Use when                                                |
|-------------|--------------------------|---------------------------------------------------------|
| `ghost`     | `icon-button--ghost`     | Default. Transparent, becomes tinted on hover.          |
| `filled`    | `icon-button--filled`    | Slightly more emphasis than ghost. Default tinted.       |
| `outlined`  | `icon-button--outlined`  | Maximum emphasis. Visible at rest with a border.         |

## Sizes

| Size  | Modifier class       | Dimensions                            |
|-------|----------------------|---------------------------------------|
| `sm`  | `icon-button--sm`    | `controlSize.sm` (32×32px)            |
| `md`  | `icon-button--md`    | `controlSize.md` (40×40px, default)   |
| `lg`  | `icon-button--lg`    | `controlSize.xl` (52×52px)            |

## State modifiers

| Modifier                  | Visual                                          |
|---------------------------|-------------------------------------------------|
| `icon-button--active`     | Icon takes brand-primary color. Used for toggleable buttons in their "on" state. |

## Data shape

```json
{
  "icon":         "string (icon name)",
  "ariaLabel":    "string",
  "variant":      "ghost" | "filled" | "outlined",
  "size":         "sm" | "md" | "lg",
  "active":       boolean,
  "disabled":     boolean
}
```

| Field       | Type                                       | Required | Default    | Notes                                                |
|-------------|--------------------------------------------|----------|------------|------------------------------------------------------|
| `icon`      | string                                     | yes      | —          | Name of the icon from the icon set.                  |
| `ariaLabel` | string                                     | yes      | —          | Required because the button has no visible text.     |
| `variant`   | `'ghost' \| 'filled' \| 'outlined'`        | no       | `'ghost'`  |                                                      |
| `size`      | `'sm' \| 'md' \| 'lg'`                      | no       | `'md'`     |                                                      |
| `active`    | boolean                                    | no       | `false`    | For toggleable buttons. Maps to `aria-pressed`.      |
| `disabled`  | boolean                                    | no       | `false`    |                                                      |

## States

| State    | Trigger                  | Visual change                                                |
|----------|--------------------------|--------------------------------------------------------------|
| Default  | —                        | Per variant.                                                  |
| Hover    | Pointer over (web)        | Variant-specific background fill.                             |
| Pressed  | Mouse/touch down          | Same as hover (transition handles).                           |
| Focused  | Keyboard focus            | Brand outline ring.                                           |
| Active   | `--active` modifier       | Icon color changes to brand-primary.                          |
| Disabled | `disabled` attr or class  | 40% opacity, no pointer events.                               |

## Behavior

- Toggleable buttons (favorite, mute, like) use the `--active` modifier. The consumer manages the boolean state.
- Non-toggleable buttons (back, menu, close) never use `--active`.
- `aria-label` is mandatory because there is no visible text. A button with no `aria-label` is a defect.

## Accessibility

- `aria-label` required.
- Toggleable buttons should add `aria-pressed="true"` when active, `aria-pressed="false"` when not. Non-toggleable buttons should not have `aria-pressed`.
- Touch target minimum 44×44pt — only the `lg` size meets this on its own. For `sm` and `md`, the consumer must ensure surrounding hit area meets the minimum (e.g. `hitSlop` on RN, padding on web).

## Animation

- Hover/press: `var(--transition-fast)` on background.
- Active state transition: instant by default. Cards using IconButton may wrap a scale animation around the icon — see `product-card.spec.md` for the favorite-tap bounce.

## Cross-platform notes

### Web
Direct `<button type="button">` consumption.

### React Native
`<Pressable>` with explicit `accessibilityRole="button"` and `accessibilityState={{ selected: active, disabled }}`. Icons come from the icon set as inline SVG (via `react-native-svg`) or as a font-icon component.

## Out of scope

- Icon + label combos. Use `button` with a future `--with-icon` modifier.
- Floating action buttons (FAB). Different visual treatment; would be a separate `fab` atom.
- Icon button groups. Compose multiple IconButtons inline; no special group component.
