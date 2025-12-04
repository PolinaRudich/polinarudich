A reusable widget that can be embedded into any HTML page via a single custom tag and script.

Built with **Vue 3**, **TypeScript**, **Vite** and **SCSS**.

---

### 1. Features

- **Embed as HTML snippet**:

  `<weather-widget></weather-widget>` + single `<script>` tag.

- **Current location by geolocation** on first visit.

- **Multiple cities list**:

  - add city by search,
  - prevent duplicates,
  - remove city from the list,
  - reorder via drag-and-drop handle.

- **Details view** for a selected city with extended metrics.

- **Settings page**:

  - light / dark theme,
  - theme persisted in `localStorage`.

- **State persistence**:

  - city list and its order saved in `localStorage`,
  - restored on next visit.

- **Smooth UX**:

  - transitions between pages,
  - smooth content updates,
  - dropdown search with outside-click close,
  - design tokens for spacing and typography.

---

### 2. Tech stack

- **Vue 3** (`<script setup>`, Composition API, `defineAsyncComponent`)
- **TypeScript** (strict typing for APIs & components)
- **Vite** (dev server & build)
- **SCSS** with design tokens (`spacing`, `typography`, theme variables)

---

### 3. Getting started

npm install
npm run dev
npm run build
npm run previewCreate `.env.local` with your weather provider key:

VITE_WEATHER_API_KEY=YOUR_API_KEY_HERE---

### 4. Embedding the widget

After `npm run build` the bundle will be in `dist/`.  
Serve it from any static host and include it on a page, for example:

<!-- anywhere in your HTML body -->
<weather-widget theme="light"></weather-widget>

<!-- script from your built bundle -->
<script type="module" src="/dist/widget.js"></script>- `theme` (optional): `"light"` or `"dark"` — initial theme.
- The script locates all `<weather-widget>` tags on the page and mounts Vue apps into them (`src/widget.ts`).

---

### 5. Project structure (key files)

- `src/widget.ts` – entry point for embedding (`<weather-widget>` scanning + `createApp`).
- `src/components/WeatherWidget.vue` – root widget component:
  - global state (cities, current page, current location),
  - theme management (`provide('theme')`, `provide('toggleTheme')`),
  - widget actions (`provide('widgetActions')`).
- `src/components/pages/PageView.vue` – page host with lazy-loaded pages & transitions.
- `src/components/pages/MainPage.vue` – main weather card for current location.
- `src/components/pages/LocationsPage.vue` +  
  `src/components/CityList.vue` + `src/components/CityCard.vue` – cities list, drag-and-drop, remove.
- `src/components/pages/DetailsPage.vue` + `DetailsRow.vue` – detailed view for a selected city.
- `src/components/pages/SettingsPage.vue` – theme toggle (uses `provide/inject`).
- `src/components/SearchPanel.vue` – search + dropdown with debounce-like UX.
- `src/api/openWeather.ts` – weather requests.
- `src/api/geolocation.ts` – geolocation logic with retries.
- `src/assets/constants.ts` – widget constants (pages config, labels, storage keys, theme names).
- `src/styles/main.scss` – global reset, widget shell, transitions.
- `src/styles/theme.scss` – light/dark theme variables.
- `src/styles/variables.scss` + `mixins.scss` + `typography.scss` – spacing & typography system.

---

### 6. Persistence & behavior details

- **Cities**:
  - stored in `localStorage` under `STORAGE_KEY`,
  - loaded on mount (`handleLoad`), updated on add / remove / reorder (`handleSave`).

- **Theme**:
  - stored under `THEME_STORAGE_KEY`,
  - read on mount; if `'light'` or `'dark'`, overrides initial `theme` prop,
  - updated each time `toggleTheme` is called from Settings.

- **Geolocation**:
  - on first mount, widget tries to get current coordinates,
  - if successful, fetches weather for that location and:
    - sets `currentLocation`,
    - adds the city to the list if it is not present yet.

---

### 7. Notes for reviewers

- The code is written as production-ready:
  - no `any`, strongly typed API responses & component props,
  - separation of concerns between pages, UI components, and data layer,
  - consistent naming (`WidgetActions`, `PageViewProps`, enums for pages/icons).
- The widget is designed to be extended with new pages/settings without touching the embedding API (`<weather-widget>` remains stable).
