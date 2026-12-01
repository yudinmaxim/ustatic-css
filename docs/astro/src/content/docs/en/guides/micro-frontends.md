---
title: Micro-frontends
description: ustatic-css strategy for Module Federation and micro-frontends
---

ustatic-css was designed for micro-frontends from the start: **a single source of classes and tokens**, no style duplication, no scoped component styles.

## Principles

- **Single source of truth.** All micro-frontends share one version of `ustatic-css` (singleton). Classes and tokens are not duplicated into MF bundles.
- **The host serves the styles.** Remotes don't ship CSS — they rely on `vars.css` plus the modules loaded by the host (or request them on demand).
- **No scoped styles.** No CSS Modules, `*.module.css`, or Shadow DOM. Utilities are global; theming happens via token overrides in wrappers (see [Theming](/en/guides/theming)).
- **Modular loading.** Only the required CSS modules (`spacing`, `flexbox`, …) are loaded — not a monolithic stylesheet.

## Module Federation example

### Shared dependency (both shell and remote)

```js
// webpack.config.js / rspack.config.js — in shell and remote
new ModuleFederationPlugin({
  shared: {
    'ustatic-css': {
      singleton: true,   // one version across the page
      requiredVersion: '^0.0.1',
    },
  },
})
```

The remote **does not import CSS** — it uses classes in markup and asks the host to load missing modules if needed:

```ts
// remote entry
import { loadStyles } from 'ustatic-css/scripts';

// The host already loaded vars.css and base modules.
// The remote loads only what is missing:
loadStyles({ modules: ['grid', 'animations'] });
```

### Host (shell)

```ts
// host: before mounting micro-frontends
import { configureUstaticCss, loadStyles } from 'ustatic-css/scripts';

// CDN or your own origin serving dist/css
configureUstaticCss({ basePath: 'https://cdn.example.com/ustatic-css' });

// Frequently used modules — eagerly
loadStyles({ modules: ['base', 'typography', 'spacing', 'flexbox', 'bg', 'border'] });
```

`loadStyles` deduplicates `<link>` tags by `href`: repeated calls from different micro-frontends won't create duplicates.

## Common mistakes

| Mistake | Why it's bad | Do instead |
|---|---|---|
| Every MF imports the whole `ustatic.css` | Duplicates ~1 MB of CSS, cascade races | Host loads modules; MFs use classes only |
| `singleton: false` for ustatic-css | Two token versions → diverging styles | `singleton: true` + `requiredVersion` |
| Scoped styles / CSS Modules in MFs | Reintroduces the isolation problem | Utilities + tokens |
| Hardcoded colors in markup/JS | Not themeable | `bg-*`/`text-*` classes, or `style="--u-..."` for one-off tokens |

## Customizing a micro-frontend

If an MF needs its own accent — don't invent classes, override tokens on the MF root element:

```css
.remote-widget {
  --u-base-color-primary-def-rgb: 168, 85, 247; /* purple for this MF */
}
```

All `bg-primary`, `text-primary`, `border-primary` inside the widget turn purple while the rest of the page is unaffected.
