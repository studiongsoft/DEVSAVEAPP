# InputCard — Atom Specification

## Purpose
A boxed input control with a floating label, optional helper text, and inline error display. Used for login, signup, and any form with low-density inputs that benefit from clear visual grouping.

## Visual reference
See `input-card.html`.

## Anatomy
A `<div>` container with three children, top-to-bottom:
1. **Label** (`__label`) — uppercase microcopy describing the field.
2. **Input** (`__input`) — the text input itself.
3. **Helper or Error** (`__helper` or `__error`) — optional text below the input.

## Variants

| Variant       | Modifier class            | Use when                                                    |
|---------------|---------------------------|-------------------------------------------------------------|
| Default       | `input-card`              | Standard input, no validation feedback shown.               |
| Error         | `input-card--error`       | Validation has failed; error message shown below input.     |
| Disabled      | `input-card--disabled`    | Input is non-interactive (loading, locked).                 |

## Data shape

```json
{
  "id":           "string",
  "label":        "string",
  "value":        "string",
  "placeholder":  "string",
  "type":         "text" | "email" | "password" | "tel" | "number",
  "helperText":   "string",
  "errorText":    "string",
  "disabled":     boolean
}
```

| Field         | Type                                                  | Required | Default   | Notes                                              |
|---------------|-------------------------------------------------------|----------|-----------|----------------------------------------------------|
| `id`          | string                                                | yes      | —         | Used for label-input pairing via `for`/`id`.       |
| `label`       | string                                                | yes      | —         | Uppercase display text.                            |
| `value`       | string                                                | yes      | `""`      | Controlled input value.                            |
| `placeholder` | string                                                | no       | —         |                                                    |
| `type`        | `'text' \| 'email' \| 'password' \| 'tel' \| 'number'` | no      | `'text'`  | HTML input type (web). RN equivalent via `keyboardType`. |
| `helperText`  | string                                                | no       | —         | Shown below input when present and no error.       |
| `errorText`   | string                                                | no       | —         | When present, activates error variant.             |
| `disabled`    | boolean                                               | no       | `false`   |                                                    |

## States

| State    | Trigger                          | Visual change                                              |
|----------|----------------------------------|------------------------------------------------------------|
| Default  | —                                | Standard appearance.                                        |
| Focused  | Input has keyboard focus          | Border becomes brand-primary; subtle glow ring.             |
| Error    | `errorText` is set                | Border red; error message shown below.                      |
| Disabled | `disabled` is true                | 50% opacity, gray background, no pointer events.            |

## Behavior

- The container card itself is not interactive — clicking the card focuses the input via the label association (handled by HTML `for`/`id`).
- Helper text and error text are mutually exclusive: when `errorText` is set, helper text is hidden.
- Error state is set declaratively by the consumer; the component does not perform validation.

## Accessibility

- `<label>` paired with `<input>` via `for` matching `id` is mandatory.
- `aria-invalid="true"` when in error state.
- `aria-describedby` references the helper or error element by id.
- Error messages use `role="alert"` so screen readers announce them when they appear.
- Disabled inputs use the `disabled` attribute, removing them from the tab order.

## Animation

- Focus transition: `var(--transition-fast)` on border and shadow.
- No entrance/exit animation defined here.

## Cross-platform notes

### Web
Direct consumption of the HTML structure. The `id`/`for` pairing is required for accessibility.

### React Native
RN has no `<input>` — use `<TextInput>`. The `<label>` becomes a `<Text>` above the input. RN does not have `:focus-within`, so manage focus state via `onFocus`/`onBlur` and apply the focused style conditionally.

```jsx
<View style={[
  styles.card,
  errorText && styles.cardError,
  disabled && styles.cardDisabled,
  focused && styles.cardFocused,
]}>
  <Text style={styles.label}>{label}</Text>
  <TextInput
    style={styles.input}
    value={value}
    onChangeText={onChange}
    onFocus={() => setFocused(true)}
    onBlur={() => setFocused(false)}
    placeholder={placeholder}
    placeholderTextColor={tokens.color.ink[300]}
    keyboardType={type === 'email' ? 'email-address' : type === 'tel' ? 'phone-pad' : 'default'}
    secureTextEntry={type === 'password'}
    editable={!disabled}
    accessibilityLabel={label}
  />
  {errorText && <Text style={styles.error} accessibilityRole="alert">{errorText}</Text>}
  {!errorText && helperText && <Text style={styles.helper}>{helperText}</Text>}
</View>
```

## Out of scope

- Inputs with leading or trailing icons. Add `--with-icon` modifier in v1.2 if needed.
- Multi-line text areas. Future `textarea-card` atom.
- Inputs with character counters. Future modifier or extension.
- Date pickers. Different concern; use `date-input` (future atom).
