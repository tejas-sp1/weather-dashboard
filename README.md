# Weather Dashboard (Vue.js)

Simple weather dashboard built with **Vue 3 + Vite**. It lets users:

- **Search current weather** by city
- See a **5-day forecast**
- **Refresh data** without reloading the page
- View **loading / error** states clearly

The app uses the three provided JSONBin endpoints to simulate:

- **Current weather**: `https://api.jsonbin.io/v3/b/6981949143b1c97be9616e06`
- **5-day forecast**: `https://api.jsonbin.io/v3/b/698194e3d0ea881f409cdb34`
- **Error response**: `https://api.jsonbin.io/v3/b/69819517ae596e708f0d49ff`

Because these are static demo endpoints, the app treats **"Bengaluru"** as the valid city for success responses. Any other city goes through the error endpoint so you can easily test error handling.

## Getting started

From the `weather-dashboard` folder:

```bash
npm install
npm run dev
```

Then open the printed `http://localhost:5173` URL in your browser.

## Usage

1. Enter a city name in the input (use **Bengaluru** for the sample success data).
2. Click **Search** to load current weather + 5-day forecast.
3. Click **Refresh** to re-fetch data for the same city without reloading the page.

## Testing

Run unit + component tests with:

```bash
npm test
```

Included tests:

- **Unit**: temperature/date formatting helpers in `src/utils/formatters.js`
- **Component**: `WeatherSummary` UI states (loading, error, data)

## Notes on state management

The main application (`App.vue`) keeps track of:

- `cityInput` – current city text
- `currentWeather` – latest current weather API record
- `forecast` – latest 5-day forecast API record
- `loading` / `error` – request state + human-readable error

Weather data is refreshed in-place via `fetch` + Vue reactivity so the page never reloads.
