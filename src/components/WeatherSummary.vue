<script setup>
import { computed } from 'vue'
import { formatTemperatureC, formatLastUpdated } from '../utils/formatters'

const props = defineProps({
  loading: { type: Boolean, default: false },
  error: { type: String, default: '' },
  current: { type: Object, default: null },
  forecast: { type: Object, default: null },
})

const hasData = computed(() => !!(props.current && props.forecast))
</script>

<template>
  <section class="weather-summary">
    <div v-if="loading" class="status status--loading">Loading weather...</div>
    <div v-else-if="error" class="status status--error">{{ error }}</div>
    <div v-else-if="hasData" class="panels">
      <article class="panel panel--current">
        <h2 class="panel__title">Current Weather</h2>
        <p class="panel__city">
          {{ current.data.city }}, {{ current.data.country }}
        </p>
        <p class="panel__temp">
          {{ formatTemperatureC(current.data.temperatureC) }}
        </p>
        <p class="panel__condition">{{ current.data.condition }}</p>
        <p class="panel__meta">
          Humidity: <strong>{{ current.data.humidityPercent }}%</strong> ·
          Wind: <strong>{{ current.data.windKmph }} km/h</strong>
        </p>
        <p class="panel__updated">
          Last updated:
          <strong>{{ formatLastUpdated(current.data.updatedAtIso) }}</strong>
        </p>
      </article>

      <article class="panel panel--forecast">
        <h2 class="panel__title">5-Day Forecast</h2>
        <ul class="forecast-list">
          <li v-for="day in forecast.data.days" :key="day.dateIso" class="forecast-list__item">
            <p class="forecast-list__date">{{ day.dateIso }}</p>
            <p class="forecast-list__temps">
              Min: {{ formatTemperatureC(day.minTempC) }} ·
              Max: {{ formatTemperatureC(day.maxTempC) }}
            </p>
            <p class="forecast-list__condition">{{ day.condition }}</p>
          </li>
        </ul>
      </article>
    </div>
    <div v-else class="status status--empty">
      Enter a city and search to see weather details.
    </div>
  </section>
</template>

<style scoped>
.weather-summary {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.status {
  padding: 1rem 1.25rem;
  border-radius: 0.75rem;
  font-size: 0.95rem;
}

.status--loading {
  background: linear-gradient(135deg, #004e92, #000428);
  color: #f4f7fb;
}

.status--error {
  background: #fff1f0;
  color: #b71c1c;
  border: 1px solid #ffcdd2;
}

.status--empty {
  background: #f5f7fb;
  color: #4b5563;
}

.panels {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1.2fr);
  gap: 1.5rem;
}

.panel {
  padding: 1.5rem;
  border-radius: 1rem;
  background: rgba(15, 23, 42, 0.85);
  color: #e5e7eb;
  box-shadow: 0 18px 45px rgba(15, 23, 42, 0.6);
  border: 1px solid rgba(148, 163, 184, 0.25);
  backdrop-filter: blur(18px);
}

.panel--forecast {
  background: rgba(15, 23, 42, 0.9);
}

.panel__title {
  margin: 0 0 0.75rem;
  font-size: 1.15rem;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: #9ca3af;
}

.panel__city {
  margin: 0 0 0.25rem;
  font-weight: 600;
  font-size: 1.2rem;
}

.panel__temp {
  margin: 0.2rem 0;
  font-size: 2.4rem;
  font-weight: 700;
}

.panel__condition {
  margin: 0;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  font-size: 0.8rem;
  color: #a5b4fc;
}

.panel__meta,
.panel__updated {
  margin: 0.75rem 0 0;
  font-size: 0.9rem;
  color: #d1d5db;
}

.forecast-list {
  list-style: none;
  margin: 0.5rem 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.forecast-list__item {
  padding: 0.5rem 0.75rem;
  border-radius: 0.6rem;
  background: rgba(15, 23, 42, 0.9);
  display: grid;
  grid-template-columns: 0.9fr 1.2fr 0.9fr;
  align-items: center;
  column-gap: 0.75rem;
}

.forecast-list__date {
  font-weight: 600;
}

.forecast-list__temps {
  margin: 0;
  font-size: 0.9rem;
}

.forecast-list__condition {
  margin: 0;
  text-align: right;
  font-size: 0.9rem;
  color: #a5b4fc;
}

@media (max-width: 900px) {
  .panels {
    grid-template-columns: minmax(0, 1fr);
  }

  .forecast-list__item {
    grid-template-columns: 1.1fr 1.2fr;
    grid-template-rows: auto auto;
  }

  .forecast-list__condition {
    grid-column: 1 / -1;
    text-align: left;
    margin-top: 0.25rem;
  }
}
</style>

