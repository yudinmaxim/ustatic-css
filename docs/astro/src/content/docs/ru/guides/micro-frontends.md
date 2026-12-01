---
title: Микрофронтенды
description: Стратегия ustatic-css для Module Federation и микрофронтендов
---

ustatic-css изначально проектировался под микрофронтенды: **единый источник классов и токенов**, без дублирования стилей и без scoped-стилей компонентов.

## Принципы

- **Один источник истины.** Все МФ используют одну версию `ustatic-css` (singleton). Классы и токены не дублируются в бандлах МФ.
- **Хост раздаёт стили.** Remote-модули не поставляют CSS — они рассчитывают на `vars.css` + нужные модули, загруженные хостом (или сам хост их догружает по запросу).
- **Никаких scoped-стилей.** Никаких CSS Modules, `*.module.css`, Shadow DOM. Утилиты глобальны, темизация — через переопределение токенов в wrapper (см. [Тематизация](/ru/guides/theming)).
- **Модульная загрузка.** Грузятся только нужные CSS-модули (`spacing`, `flexbox`, …), а не монолитная таблица.

## Module Federation: пример

### Shared-зависимость (и shell, и remote)

```js
// webpack.config.js / rspack.config.js — и у shell, и у remote
new ModuleFederationPlugin({
  shared: {
    'ustatic-css': {
      singleton: true,   // одна версия на всю страницу
      requiredVersion: '^0.0.1',
    },
  },
})
```

Remote **не импортирует CSS** — он использует классы в разметке и при необходимости просит хост догрузить модули:

```ts
// remote entry
import { loadStyles } from 'ustatic-css/scripts';

// Хост уже загрузил vars.css и базовые модули.
// Remote догружает только то, чего не хватает:
loadStyles({ modules: ['grid', 'animations'] });
```

### Хост (shell)

```ts
// host: до монтирования МФ
import { configureUstaticCss, loadStyles } from 'ustatic-css/scripts';

// CDN или собственный origin, где лежит dist/css
configureUstaticCss({ basePath: 'https://cdn.example.com/ustatic-css' });

// Часто используемые модули — сразу
loadStyles({ modules: ['base', 'typography', 'spacing', 'flexbox', 'bg', 'border'] });
```

`loadStyles` дедуплицирует `<link>` по `href`: повторные вызовы из разных МФ не создадут дубликатов.

## Типичные ошибки

| Ошибка | Почему плохо | Как правильно |
|---|---|---|
| Каждый МФ импортирует `ustatic.css` целиком | Дублирование ~1 МБ CSS, гонки каскада | Хост грузит модули, МФ — только классы |
| `singleton: false` для ustatic-css | Две версии токенов → разъехавшиеся стили | `singleton: true` + `requiredVersion` |
| Scoped-стили / CSS Modules в МФ | Возвращает проблему изоляции, от которой уходили | Утилиты + токены |
| Хардкод цветов в разметке/JS | Не темизируется | Классы `bg-*`/`text-*` или `style="--u-..."` для разовых токенов |

## Кастомизация МФ

Если МФ нужен свой акцент — не плодите классы, переопределите токены на корневом элементе МФ:

```css
.remote-widget {
  --u-base-color-primary-def-rgb: 168, 85, 247; /* фиолетовый для этого МФ */
}
```

Все `bg-primary`, `text-primary`, `border-primary` внутри виджета станут фиолетовыми, остальная страница не пострадает.
