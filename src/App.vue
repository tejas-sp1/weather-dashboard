<script setup>
import { ref } from 'vue'
import WeatherSummary from './components/WeatherSummary.vue'

const cityInput = ref('')
const loading = ref(false)
const error = ref('')
const currentWeather = ref(null)
const forecast = ref(null)

const CURRENT_URL = 'https://api.jsonbin.io/v3/b/6981949143b1c97be9616e06'
const FORECAST_URL = 'https://api.jsonbin.io/v3/b/698194e3d0ea881f409cdb34'
const ERROR_URL = 'https://api.jsonbin.io/v3/b/69819517ae596e708f0d49ff'

async function fetchJson(url) {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }
  const json = await response.json()
  return json
}

async function loadWeather() {
  const trimmed = cityInput.value.trim()
  error.value = ''

  // Simple validation + routing to the error endpoint so we can demonstrate
  // error handling using the provided API.
  const shouldError = !trimmed || trimmed.toLowerCase() !== 'bengaluru'

  loading.value = true
  try {
    if (shouldError) {
      const json = await fetchJson(ERROR_URL)
      const apiError = json?.record?.error
      throw new Error(apiError?.message || 'City not found.')
    }

    const [currentJson, forecastJson] = await Promise.all([
      fetchJson(CURRENT_URL),
      fetchJson(FORECAST_URL),
    ])

    if (currentJson.record?.status !== 'success') {
      throw new Error('Unable to load current weather.')
    }
    if (forecastJson.record?.status !== 'success') {
      throw new Error('Unable to load forecast.')
    }

    currentWeather.value = currentJson.record
    forecast.value = forecastJson.record
  } catch (e) {
    currentWeather.value = null
    forecast.value = null
    error.value = e instanceof Error ? e.message : 'Something went wrong.'
  } finally {
    loading.value = false
  }
}

function refreshWeather() {
  // Refresh the data for the currently selected city without reloading the page.
  if (!cityInput.value.trim()) {
    error.value = 'Enter a city to refresh weather.'
    return
  }
  loadWeather()
}
</script>

<template>
  <main class="page">
    <header class="page__header">
      <div>
        <h1 class="page__title">Weather Dashboard</h1>
        <p class="page__subtitle">
          Search for a city to view the current conditions and 5-day forecast.
          Use <strong>Bengaluru</strong> to see sample data.
        </p>
      </div>
    </header>

    <section class="search">
      <label class="search__field">
        <span class="search__label">City</span>
        <input
          v-model="cityInput"
          class="search__input"
          type="text"
          name="city"
          placeholder="Enter a city name, e.g. Bengaluru"
        />
      </label>
      <div class="search__actions">
        <button class="btn btn--primary" type="button" @click="loadWeather">
          Search
        </button>
        <button class="btn btn--ghost" type="button" @click="refreshWeather">
          Refresh
        </button>
      </div>
    </section>

    <WeatherSummary
      :loading="loading"
      :error="error"
      :current="currentWeather"
      :forecast="forecast"
    />
  </main>
</template>

<style scoped>
.page {
  min-height: 100vh;
  padding: 2.5rem 1.5rem 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
  background: radial-gradient(circle at top, #1e3a8a, #020617 55%, #000);
  color: #e5e7eb;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

.page__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  max-width: 960px;
  margin: 0 auto;
}

.page__title {
  margin: 0;
  font-size: 2.4rem;
  letter-spacing: 0.04em;
}

.page__subtitle {
  margin: 0.5rem 0 0;
  max-width: 40rem;
  color: #cbd5f5;
  font-size: 0.98rem;
}

.search {
  max-width: 960px;
  margin: 0 auto;
  padding: 1.25rem 1.5rem;
  border-radius: 1rem;
  background: rgba(15, 23, 42, 0.85);
  border: 1px solid rgba(148, 163, 184, 0.4);
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 1.25rem;
}

.search__field {
  flex: 1 1 220px;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.search__label {
  font-size: 0.82rem;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: #9ca3af;
}

.search__input {
  padding: 0.65rem 0.85rem;
  border-radius: 0.6rem;
  border: 1px solid rgba(148, 163, 184, 0.8);
  background: rgba(15, 23, 42, 0.9);
  color: #f9fafb;
  font-size: 0.98rem;
}

.search__input::placeholder {
  color: #6b7280;
}

.search__input:focus-visible {
  outline: 2px solid #3b82f6;
  outline-offset: 2px;
}

.search__actions {
  display: flex;
  gap: 0.75rem;
}

.btn {
  border-radius: 999px;
  border: 1px solid transparent;
  padding: 0.6rem 1.4rem;
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background-color 0.18s ease, color 0.18s ease, border-color 0.18s ease,
    transform 0.08s ease;
}

.btn--primary {
  background: linear-gradient(135deg, #3b82f6, #6366f1);
  color: #f9fafb;
  box-shadow: 0 12px 30px rgba(59, 130, 246, 0.45);
}

.btn--primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 16px 40px rgba(59, 130, 246, 0.55);
}

.btn--ghost {
  background: transparent;
  color: #e5e7eb;
  border-color: rgba(148, 163, 184, 0.7);
}

.btn--ghost:hover {
  background: rgba(15, 23, 42, 0.9);
}

@media (max-width: 768px) {
  .page {
    padding-inline: 1rem;
  }

  .page__title {
    font-size: 2rem;
  }

  .search {
    align-items: stretch;
  }

  .search__actions {
    width: 100%;
    justify-content: flex-start;
  }
}
</style>
