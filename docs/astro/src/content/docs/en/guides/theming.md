---
title: Theming and token overrides
description: How to locally override ustatic-css design tokens via CSS custom properties
---

All ustatic-css utility classes are built on `--u-*` CSS custom properties. Any token can be overridden inside any container — and every utility inside picks up the new value automatically. No scoped styles or CSS Modules needed.

## Basic pattern: wrapper + token override

```css
.theme-accent {
  --u-base-color-primary-def-rgb: 225, 29, 72; /* rose-600 instead of the default primary */
}
```

```html
<div class="theme-accent">
  <button class="bg-primary text-white px-4 py-2 rounded">Button</button>
</div>
```

`var(--u-*)` is substituted where the property is used, so overriding a variable on a wrapper affects all descendants — no `!important`, no global style changes. Outside `.theme-accent` the button keeps the default color.

## Variable names

The prefix is always `--u-`, followed by the design-token path. Key namespaces:

| What you override | Variables | Example class |
|---|---|---|
| `m-*`, `p-*` spacing | `--u-base-position-*` | `.p-4` → `var(--u-base-position-4)` |
| `w-*`, `h-*` sizing | `--u-base-size-*` | `.w-4` → `var(--u-base-size-4)` |
| `gap-*` | `--u-base-step-*` | `.gap-4` → `var(--u-base-step-4)` |
| Colors | `--u-base-color-{name}-{shade}-rgb` | `.bg-primary` → `--u-base-color-primary-def-rgb` |

Full list — in `src/css/assets/tokens/_ustatic-vars.scss` or via `useTokens` ([API](/en/api/use-tokens)).

:::caution[Colors are RGB triplets]
Color utilities compose values via `rgba(var(--u-...-rgb), var(--u-base-color-opacity))`. To recolor `.bg-primary`, override the **`-rgb` variable** (three comma-separated numbers), not a hex value:

```css
/* works for bg-* */
--u-base-color-primary-def-rgb: 225, 29, 72;

/* does NOT affect bg-* */
--u-base-color-primary-def: #e11d48;
```
:::

## Replacing a whole palette

The `primary` scale consists of stops `50`–`950` plus the `def` alias. To fully rebrand, override the stops you use:

```css
.theme-brand {
  --u-base-color-primary-def-rgb: 34, 197, 94;   /* green-500 */
  --u-base-color-primary-500-rgb: 34, 197, 94;
  --u-base-color-primary-600-rgb: 22, 163, 74;
  --u-base-color-primary-700-rgb: 21, 128, 61;
}
```

## Dark theme

There are no semantic "surface"/"text" tokens — utilities reference concrete color stops. A convenient dark theme trick is **inverting `white`/`black`**: since `.bg-white` reads `--u-base-color-white-rgb` and `.text-black` reads `--u-base-color-black-rgb`, you can swap them:

```css
[data-theme="dark"] {
  --u-base-color-white-rgb: 17, 24, 39;    /* bg-white → near-black */
  --u-base-color-black-rgb: 249, 250, 251; /* text-black → near-white */
  --u-base-color-primary-def-rgb: 96, 165, 250;
}
```

```js
document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
```

If the inversion is too blunt — override specific stops (`--u-base-color-gray-900-rgb`, etc.) to match your markup.

## Limitations

- Overrides only work for styles using `var(--u-*)`. If a utility has a hardcoded value, the token won't apply (such cases are being removed, but verify in the [class registry](/en/reference/classes)).
- Override the variable on the container that needs the local theme rather than on `:root` — otherwise you change it for the whole page.
- For translucent colors use `bg-{color}-{shade}` + `bg-opacity-{0|25|50|75|100}` — opacity is also a token (`--u-base-color-opacity`).
