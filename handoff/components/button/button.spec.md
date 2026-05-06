# Button — Atom Specification

## Purpose
Triggers an action. The most reused interactive primitive across the app.

## Visual reference
See `button.html`.

## Anatomy
A single `<button>` element. Buttons may include an 18px leading icon followed by `__label`. When in `loading` state, it contains `__spinner` and `__label`.

## Variants

| Variant     | Modifier class       | Use when                                                  |
|-------------|----------------------|-----------------------------------------------------------|
| `primary`   | `button--primary`    | The dominant call-to-action on a screen. Also called `main` in Figma. |
| `secondary` | `button--secondary`  | Supporting actions next to a primary.                     |
| `ghost`     | `button--ghost`      | Tertiary actions, dialog cancel, low-emphasis links.      |
| `danger`    | `button--danger`     | Destructive or irreversible actions.                       |

A button MUST have exactly one variant modifier.

## Sizes

| Size  | Modifier class | Use when                                       |
|-------|----------------|------------------------------------------------|
| `sm`  | `button--sm`   | Inside a dense layout — toolbars, table rows.  |
| `md`  | `button--md`   | Default. Standard form actions.                |
| `lg`  | `button--lg`   | Hero CTAs, primary onboarding actions.         |

A button MUST have exactly one size modifier.

## Layout modifier

| Modifier         | Effect                                                  |
|------------------|---------------------------------------------------------|
| `button--block`  | Expands to fill its container width. Used in bottom action bars. |

## Data shape

```json
{
  "label":    "string",
  "variant":  "primary" | "secondary" | "ghost" | "danger",
  "size":     "sm" | "md" | "lg",
  "block":    boolean,
  "icon":     "buttonStore" | "buttonHeart" | null,
  "disabled": boolean,
  "loading":  boolean
}
```

| Field      | Type                                                | Required | Default   | Notes                                              |
|------------|-----------------------------------------------------|----------|-----------|----------------------------------------------------|
| `label`    | string                                              | yes      | —         | Display text.                                      |
| `variant`  | `'primary' \| 'secondary' \| 'ghost' \| 'danger'`  | yes      | —         | No default; consumer must specify.                 |
| `size`     | `'sm' \| 'md' \| 'lg'`                              | no       | `'md'`    | Defaults to medium.                                |
| `block`    | boolean                                             | no       | `false`   | Full-width when true.                              |
| `icon`     | string \| null                                      | no       | `null`    | Optional leading icon. Primary Figma example uses `buttonStore`; secondary uses `buttonHeart`. |
| `disabled` | boolean                                             | no       | `false`   | Greys out, blocks interaction.                     |
| `loading`  | boolean                                             | no       | `false`   | Shows spinner, blocks interaction. Label remains visible. |

## States

| State    | Trigger                       | Visual change                                            |
|----------|-------------------------------|----------------------------------------------------------|
| Default  | —                             | Per variant.                                              |
| Hover    | Pointer over (web)             | Variant-specific (darker bg for primary, fill for ghost). |
| Pressed  | Mouse/touch down               | Slight darken via :active (handled by transition).        |
| Focused  | Keyboard focus (web)           | Brand outline ring.                                       |
| Disabled | `disabled` attr or class       | 50% opacity, no pointer events.                           |
| Loading  | `button--loading` modifier     | Spinner before label, cursor `progress`, no pointer events. |

## Behavior

- Default `type` is `button`. Studio's HTML reference always sets `type="button"` explicitly to prevent accidental form submission. Dev consumers should set `type="submit"` only when the button is the primary form action.
- Loading state must keep the label visible. Hiding the label causes layout shift when the spinner appears.
- Disabled state is final from the consumer's perspective — no hover, no focus, no activation.

## Accessibility

- Always renders as `<button>`. Never as a `<div>` or `<a>` for actions.
- `aria-busy="true"` is required when in loading state.
- `aria-disabled="true"` is preferred over the `disabled` attribute when the button needs to remain focusable for tab order (e.g. wizard "Next" disabled until form valid). Default to the `disabled` attribute otherwise.
- Touch target minimum 44×44pt — enforced by `min-height` on size modifiers.

## Animation

- Hover/press: `var(--transition-fast)` on background and border.
- Loading spinner: `var(--duration-slow)` linear infinite rotation.

## Cross-platform notes

### Web
Direct `<button>` consumption. Apply classes per variant + size + modifiers.

### React Native
Wrap in `<Pressable>`. RN has no native `disabled` attribute — use `disabled` prop on `<Pressable>` and apply the disabled style manually:

```jsx
<Pressable
  onPress={onPress}
  disabled={disabled || loading}
  accessibilityRole="button"
  accessibilityState={{ disabled, busy: loading }}
  style={({ pressed }) => [
    styles.button,
    styles[`button_${variant}`],
    styles[`button_${size}`],
    block && styles.button_block,
    disabled && styles.button_disabled,
    pressed && styles.button_pressed,
  ]}
>
  {loading && <Spinner />}
  <Text style={styles.button_label}>{label}</Text>
</Pressable>
```

The CSS spinner animation translates to `Animated.loop(Animated.timing(rotation, { toValue: 1, duration: 400 }))` or Reanimated's `withRepeat(withTiming(...))`.

## Out of scope

- Icon-only buttons. Use `icon-button` atom.
- Button groups (segmented controls). Different concern; future `segmented-control` atom.
- Link buttons (visually a button, semantically a link). Use a regular `<a>` styled with the button class — but this should be rare; prefer separating navigation from action.
