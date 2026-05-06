# Store card

## Purpose
List item for choosing a pickup location with distance, hours, stock signal, and open/closed state.

## Anatomy
See `store-card.html`. Key regions: `store-card__main`, `store-card__aside`, meta lines.

## Data
Resolve fields from `mock.json` → `stores[]` by id (`STORE_NAME`, `STORE_ADDRESS`, etc.).

## Behavior
- Selection toggles `selected` / `aria-selected` in the target implementation map.
- Unavailable stores use additional modifiers per prototype (`unavailable`).

## Accessibility
- Single `aria-label` summarizes name, address, status, stock, and distance.
