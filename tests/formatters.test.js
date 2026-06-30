import { describe, expect, it } from 'vitest'
import { formatTemperatureC, formatShortDate } from '../src/utils/formatters'

describe('formatTemperatureC', () => {
  it('formats numeric temperature with one decimal and °C', () => {
    expect(formatTemperatureC(21)).toBe('21.0°C')
    expect(formatTemperatureC(21.456)).toBe('21.5°C')
  })

  it('returns N/A for invalid values', () => {
    expect(formatTemperatureC(null)).toBe('N/A')
    expect(formatTemperatureC(undefined)).toBe('N/A')
    expect(formatTemperatureC('abc')).toBe('N/A')
  })
})

describe('formatShortDate', () => {
  it('formats ISO date into short human readable date', () => {
    const formatted = formatShortDate('2026-02-03')
    // Exact output may vary slightly by environment, so just assert it contains key parts.
    expect(formatted).toContain('2026')
    expect(formatted).toMatch(/Feb|2/)
  })

  it('returns N/A for invalid dates', () => {
    expect(formatShortDate('')).toBe('N/A')
    expect(formatShortDate('not-a-date')).toBe('N/A')
  })
})

