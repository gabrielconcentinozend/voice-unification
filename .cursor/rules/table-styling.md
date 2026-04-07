# Table Component Styling Standards

## Reference Component

Use `.procedures-table-shell` as the reference implementation for all table styling.

## Border Color

All table components must use the subtle border color for a cleaner, lighter appearance:

```css
border: 1px solid var(--border-subtle);  /* #e8eaec / rgba(232, 234, 236, 1) */
```

Do NOT use `--border-default` (#d8dcde) for table borders.

## Header Styling (No Solid Fill)

Table headers must have transparent backgrounds to inherit from the shell:

```css
thead th {
  background: unset;  /* NOT var(--bg-subtle) or solid colors */
}
```

The subtle background comes from the outer shell container, not the header cells.

## Body Shadow Effect

Table body/content area must have the raised card effect with upward shadow:

```css
tbody {
  background: var(--bg-default);
  border-radius: 16px;
  box-shadow: 0 -1px 4px rgba(0,0,0,0.05);  /* Shadow above body */
}
```

Do NOT put shadow on `thead`. The shadow goes on `tbody` to create the raised content card effect.

## Standard Table Shell Structure

```css
/* Outer shell - subtle background with border */
.table-shell {
  background: var(--bg-subtle);
  border: 1px solid var(--border-subtle);
  border-radius: 16px;
  padding: 0;
  overflow: hidden;
}

/* Header - transparent, inherits shell bg */
.table-head {
  background: unset;
}

/* Body - white card with upward shadow */
.table-body {
  background: var(--bg-default);
  border-radius: 16px;
  box-shadow: 0 -1px 4px rgba(0,0,0,0.05);
}
```

## Applicable Components

- `.table-wrap` - main data table wrapper
- `.procedures-table-shell` - procedures table container
- Any new table or data grid components
