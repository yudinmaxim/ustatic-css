# ustatic-css

> **u**tility **static** **css** framework — набор утилитарных CSS-классов для быстрой разработки интерфейсов.

<p align="center">
  <img src="https://img.shields.io/badge/version-0.0.1-blue" alt="Версия">
  <img src="https://img.shields.io/badge/license-MIT-green" alt="Лицензия">
  <img src="https://img.shields.io/badge/module-ESM%20%7C%20CJS-lightgrey" alt="Модули">
</p>

**[🇺🇸 English version](./README.md)**

---

## 📦 Обзор

**ustatic-css** — утилитарный CSS-фреймворк для создания современных интерфейсов. Основан на токенах дизайн-системы.

### Почему ustatic-css?

В микрофронтендах типичные утилитарные фреймворки (Tailwind, UnoCSS) создают сложности:
- Сложные конфигурации, требующие синхронизации между командами
- Дублирование стилей между модулями, увеличивающее размер бандла

**ustatic-css** решает эти проблемы:
- Единая система токенов для консистентности между микрофронтендами
- Модульная загрузка только нужных стилей
- Возможность активации классов в рантайме

### Проект включает

- 🎨 Утилитарные CSS-классы для типографики, отступов, позиционирования, цветов
- 🧩 Хуки `useCssProperties` и `useTokens` для управления стилями в JavaScript
- 🌐 Адаптивный дизайн с брейкпоинтами `xs`, `md`, `def`, `lg`
- 🔌 Экспорт модулей как ESM и CJS

## 🎨 Кастомизация

ustatic-css построен на дизайн-токенах (CSS-переменные `--u-*`). Чтобы локально переопределить токены, оберните контент в уникальный класс и переопределите переменные внутри:

```css
.theme-accent {
  --u-base-color-primary-def-rgb: 225, 29, 72;
}
```

```html
<div class="theme-accent">
  <button class="bg-primary text-white px-4 py-2 rounded">Кнопка</button>
</div>
```

Все утилитарные классы внутри обёртки автоматически подхватят новые значения —
без scoped-стилей и `!important`. Важно: цветовые утилиты используют
**RGB-триплеты** (`--u-base-color-*-rgb`), а не hex. Отступы — `--u-base-position-*`,
размеры — `--u-base-size-*`, `gap-*` — `--u-base-step-*`.
Полная карта неймспейсов: [гайд по тематизации](https://yudinmaxim.github.io/ustatic-css/ru/guides/theming).

## 🧩 Стратегия для микрофронтендов

- **Единый источник истины**: одна версия `ustatic-css` на все МФ (`singleton: true` в Module Federation).
- **Без scoped-стилей**: утилиты глобальны, темизация — через переопределение токенов в обёртках.
- **Хост раздаёт стили**: remote-модули не поставляют CSS — хост грузит `vars.css` + модули через `loadStyles({ modules: [...] })`.
- **Без дублирования стилей**: никаких CSS Modules и сборок Tailwind в каждом МФ.

Полная настройка (конфиг Module Federation, типичные ошибки): [гайд по микрофронтендам](https://yudinmaxim.github.io/ustatic-css/ru/guides/micro-frontends).

## 🌐 Документация

Полная документация доступна на сайте [https://yudinmaxim.github.io/ustatic-css/ru/](https://yudinmaxim.github.io/ustatic-css/ru/)

- [📘 `useCssProperties` — Управление CSS-свойствами](https://yudinmaxim.github.io/ustatic-css/ru/api/use-css-properties)
- [📘 `useTokens` — Работа с токенами CSS](https://yudinmaxim.github.io/ustatic-css/ru/api/use-tokens)
- [📘 Утилитарные классы (подробно)](https://yudinmaxim.github.io/ustatic-css/ru/guides/css-classes)
- [🎨 Темизация и переопределение токенов](https://yudinmaxim.github.io/ustatic-css/ru/guides/theming)
- [🧩 Микрофронтенды](https://yudinmaxim.github.io/ustatic-css/ru/guides/micro-frontends)
- [📗 Словарь всех классов](https://yudinmaxim.github.io/ustatic-css/ru/reference/classes) — полный список с примерами использования

## 🚀 Быстрый старт

### Установка

```bash
npm install ustatic-css
```

### Использование

#### CSS-классы

Подключите основной файл стилей:

```js
import 'ustatic-css';
```

Или импортируйте отдельные модули:

```js
import 'ustatic-css/base';
import 'ustatic-css/typography';
import 'ustatic-css/spacing';
import 'ustatic-css/flexbox';
```

Используйте классы в разметке:

```html
<!-- Карточка с flexbox -->
<div class="flex justify-between items-center p-4 bg-white border border-gray-200 rounded">
  <span class="text-lg font-semibold text-gray-800">Заголовок</span>
  <button class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 cursor-pointer">
    Кнопка
  </button>
</div>

<!-- Бейдж -->
<span class="inline-block px-2 py-1 text-xs font-semibold text-red-600 bg-red-100 rounded">
  New
</span>

<!-- Анимация вращения -->
<div class="animation:spin-4">⚙️</div>
```

### Доступные классы

**Основные модули:**
- **Типографика**: `.text-{size}`, `.font-{weight}`, `.text-{color}-{brightness}`
- **Отступы**: `.m-{space}`, `.p-{space}`, `.mt-{space}`, `.px-{space}` и т.д.
- **Flexbox**: `.flex`, `.items-center`, `.justify-between`, `.gap-{size}`
- **Позиционирование**: `.relative`, `.absolute`, `.z-{index}`
- **Фон**: `.bg-{color}-{brightness}`, `.bg-opacity-{0|25|50|75|100}`
- **Границы**: `.border`, `.border-{color}-{brightness}`, `.rounded-{size}` (например, `.rounded`, `.rounded-lg`)
- **Размеры**: `.w-{size}`, `.h-{size}`, `.min-w-{size}`, `.max-h-{size}`
- **Эффекты**: `.opacity-{0-100}`, `.rotate-{angle}`
- **Анимации**: `.blink`, `.animation:spin-{1-10}`, `.active:pulse`

**Цвета с яркостью:** Все цветовые классы поддерживают указания яркости через дефис:
- `.bg-red-500`, `.bg-blue-300`, `.bg-green-700`
- `.text-gray-600`, `.text-primary-400`
- `.border-purple-500`, `.border-orange-200`

Полный список из 7000+ классов см. в [Словаре утилитарных классов](https://yudinmaxim.github.io/ustatic-css/ru/reference/classes).

#### Активация стилей в рантайме

Для загрузки стилей используйте готовый Vue-плагин или универсальный метод. Прямой динамический импорт CSS через `import()` не требуется.

#### Vue 3 плагин (готовый)

Пакет предоставляет готовый плагин для активации стилей на лету.

```js
// main.js / main.ts
import { createApp } from 'vue';
import { ustaticCss } from 'ustatic-css/scripts';
import App from './App.vue';

const app = createApp(App);

// Вариант 1: загрузить конкретные модули фреймворка
app.use(ustaticCss, {
  modules: ['flexbox', 'spacing', 'typography'] // см. список модулей ниже
});

// Вариант 2: автоподбор модулей по используемым классам
app.use(ustaticCss, {
  classes: ['flex', 'p-4', 'text-lg']
});

app.mount('#app');
```

Опции плагина/загрузчика:

| Опция | Тип | Описание |
|-------|-----|----------|
| `modules` | `string[]` | Список модулей для подключения |
| `classes` | `string[]` | Список классов для автоподбора модулей |

**Доступные модули:** `align`, `animations`, `base`, `bg`, `border`, `cursor`, `display`, `divider`, `effects`, `filters`, `flexbox`, `grid`, `grid-columns`, `hide`, `interactivity`, `outline`, `position`, `rounded`, `scroll`, `sizing`, `spacing`, `typography`

Если опции не заданы — подключаются базовые стили (`ustatic.css`) и переменные (`vars.css`).

#### Примеры использования загрузчика

```js
// Vue 3: загрузить конкретные модули
app.use(ustaticCss, {
  modules: ['flexbox', 'spacing', 'typography', 'border']
});

// Vue 3: автоподбор по классам
app.use(ustaticCss, {
  classes: ['flex', 'p-4', 'text-lg', 'bg-blue-500']
});

// Vanilla JS / React / Svelte: явная загрузка
import { loadStyles, configureUstaticCss } from 'ustatic-css/scripts';

loadStyles({ modules: ['typography', 'spacing'] });

// Автоподбор по классам
loadStyles({ classes: ['flex', 'justify-between', 'items-center'] });

// Глобальная конфигурация basePath (один раз)
configureUstaticCss({ basePath: '/assets/ustatic-css' });
loadStyles(); // использует глобальный basePath
```

> **Примечание:** `loadStyles` маппит классы на **целые CSS-модули**, а не на отдельные свойства. Например, использование `p-4` загружает весь модуль `spacing.css` (~37 KB), а не одно правило. Модули кэшируются браузером после первой загрузки.

#### SSR-совместимость

Метод `loadStyles` безопасно работает при SSR: если `document` недоступен, загрузка пропускается на сервере и выполняется в браузере. Для генерации HTML на сервере используйте `getStyleLinks`:

```ts
import { getStyleLinks } from 'ustatic-css/scripts';

// В SSR (Astro, Next.js и т.д.)
const links = getStyleLinks({ mode: 'ssr', basePath: '/ustatic-css' });
// links = [
//   { href: '/ustatic-css/modules/flexbox.css', rel: 'stylesheet', type: 'text/css' },
//   { href: '/ustatic-css/vars.css', rel: 'stylesheet', type: 'text/css' }
// ]
// Преобразуйте в <link> теги в HTML-шаблоне
```

**Одинаковый `basePath` на сервере и клиенте** предотвращает дублирование CSS при гидратации: `loadStyles` проверяет DOM перед добавлением `<link>`.

## 🧩 Особенности

- **Готовый Vue-плагин** — активация и подгрузка модульных стилей в рантайме
- **Универсальный загрузчик** — метод `loadStyles` для любых сред (Vanilla/React/Svelte/Nuxt/SSR)
- **Автоподбор модулей** — загрузчик автоматически определит нужные модули по списку классов
- **Токены дизайн-системы** — все стили основаны на единой системе токенов
- **7000+ утилитарных классов** — 22 модулей для типографики, отступов, позиционирования, цветов и эффектов
- **Цвета с яркостью** — поддержка оттенков вида `{color}-{brightness}` (red-500, blue-300, green-700)
- **Динамические хуки** — `useCssProperties` и `useTokens` для управления стилями в JavaScript
- **Адаптивность** — поддержка брейкпоинтов `xs`, `md`, `def`, `lg`
- **Модульность** — импорт только нужных компонентов для уменьшения размера бандла
- **SSR-совместимость** — безопасная работа на сервере и в браузере
- **ESM и CJS** — поддержка современных стандартов модулей

## TODO
[ ] Разработка интерактивных примеров и документации на работу с библиотекой

[ ] Публикация в публичных сервисах


## 📄 Лицензия

Этот проект распространяется под лицензией MIT. Подробнее см. в файле [LICENSE](./LICENSE).

---

🤖 *Часть документации создана с применением искусственного интеллекта для улучшения читаемости и полноты.*

