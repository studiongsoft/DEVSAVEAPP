# Chip — Atom Specification

## Purpose

An interactive pill used for filters, category selections, multi-select tags, and option toggles. Visually similar to Badge but interactive (pressable, selectable).

## Visual reference

See `chip.html`.

## Anatomy

A `<button>` with text content.

## Sizes


| Size | Modifier class | Min height                       | Use when                           |
| ---- | -------------- | -------------------------------- | ---------------------------------- |
| `sm` | `chip--sm`     | `controlSize.xs` (28px)          | Dense filter rows, tag clouds.     |
| `md` | (none)         | `controlSize.md` (40px, default) | Standard filter chips.             |
| `lg` | `chip--lg`     | `controlSize.lg` (44px)          | Touch-friendly mobile filter rows. |


## State modifiers


| Modifier       | Visual                                                 |
| -------------- | ------------------------------------------------------ |
| `chip--active` | Inverted: dark background, white text. Selected state. |


## Data shape

```json
{
  "label":    "string",
  "value":    "string",
  "active":   boolean,
  "size":     "sm" | "md" | "lg",
  "disabled": boolean
}
```


| Field      | Type                 | Required | Default | Notes                                          |
| ---------- | -------------------- | -------- | ------- | ---------------------------------------------- |
| `label`    | string               | yes      | —       | Display text.                                  |
| `value`    | string               | yes      | —       | Identifier sent back to the consumer on press. |
| `active`   | boolean              | no       | `false` | Selected state.                                |
| `size`     | `'sm' | 'md' | 'lg'` | no       | `'md'`  |                                                |
| `disabled` | boolean              | no       | `false` |                                                |


## States


| State    | Trigger                  | Visual change                                   |
| -------- | ------------------------ | ----------------------------------------------- |
| Default  | —                        | White background, ink-700 text, ink-100 border. |
| Hover    | Pointer over (web)       | ink-50 background, darker border.               |
| Active   | `chip--active` modifier  | ink-900 background, white text.                 |
| Focused  | Keyboard focus           | Brand outline ring.                             |
| Disabled | `disabled` attr or class | 40% opacity, no pointer events.                 |


## Behavior

- A chip is always a `<button>`. Even in a "filter group" context, each chip is independently activatable.
- Single-select groups (only one chip active at a time) are managed by the consumer — the chip itself doesn't enforce mutual exclusion.
- Multi-select groups (multiple chips active simultaneously) are also consumer-managed.
- The consumer decides whether activating a chip toggles or only selects (e.g. category filters typically toggle; gender pickers typically only select).

## Accessibility

- `aria-pressed="true"` when active, `"false"` when not (for toggleable behavior).
- For radio-group behavior (single-select), use `role="radio"` on each chip and `role="radiogroup"` on the container; `aria-checked` instead of `aria-pressed`.
- Touch target: `lg` meets 44pt minimum on its own. `sm` and `md` need surrounding hit area.

## Animation

- Hover/active transitions: `var(--transition-fast)`.
- No entrance/exit animation defined at chip level.

## Cross-platform notes

### Web

Direct `<button>` consumption.

### React Native

`<Pressable>` with `accessibilityRole="button"` (toggle) or `accessibilityRole="radio"` (single-select group). Set `accessibilityState={{ selected: active, disabled }}`.

## Out of scope

- Chips with leading icons. Add `chip--with-icon` in v1.2 if needed.
- Removable chips (with X button). Different concern; future `tag` atom.
- Counter chips ("Filters (3)"). Compose Chip + Badge if needed.

