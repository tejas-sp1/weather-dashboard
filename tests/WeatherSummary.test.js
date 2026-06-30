import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import WeatherSummary from '../src/components/WeatherSummary.vue'

const baseCurrent = {
  data: {
    city: 'Bengaluru',
    country: 'IN',
    temperatureC: 29,
    condition: 'Partly Cloudy',
    humidityPercent: 62,
    windKmph: 10,
    updatedAtIso: '2026-02-03T10:30:00+05:30',
  },
}

const baseForecast = {
  data: {
    days: [
      {
        dateIso: '2026-02-03',
        minTempC: 21,
        maxTempC: 28,
        condition: 'Cloudy',
      },
    ],
  },
}

describe('WeatherSummary', () => {
  it('renders loading state', () => {
    const wrapper = mount(WeatherSummary, {
      props: { loading: true },
    })

    expect(wrapper.text()).toContain('Loading weather')
  })

  it('renders error state', () => {
    const wrapper = mount(WeatherSummary, {
      props: { loading: false, error: 'City not found' },
    })

    expect(wrapper.text()).toContain('City not found')
  })

  it('renders data state when current weather and forecast are provided', () => {
    const wrapper = mount(WeatherSummary, {
      props: {
        loading: false,
        error: '',
        current: baseCurrent,
        forecast: baseForecast,
      },
    })

    expect(wrapper.text()).toContain('Current Weather')
    expect(wrapper.text()).toContain('5-Day Forecast')
    expect(wrapper.text()).toContain('Bengaluru')
  })
})

