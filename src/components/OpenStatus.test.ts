import { describe, expect, it } from 'vitest'
import { openState } from './OpenStatus'

// Helsinki is UTC+2 in winter, UTC+3 in summer. Hours: Mon–Fri 7–22, Sat 7–13, Sun closed.
const at = (iso: string) => openState(new Date(iso))

describe('openState (Finnish time)', () => {
  it('is open during opening hours and says when it closes', () => {
    expect(at('2026-12-07T08:00:00Z')).toEqual({ open: true, text: 'Halli auki nyt – suljemme klo 22' }) // Mon 10:00
    expect(at('2026-12-12T10:59:00Z')).toEqual({ open: true, text: 'Halli auki nyt – suljemme klo 13' }) // Sat 12:59
  })

  it('flips exactly at opening and closing time', () => {
    expect(at('2026-12-07T04:59:00Z').open).toBe(false) // Mon 6:59
    expect(at('2026-12-07T05:00:00Z').open).toBe(true) // Mon 7:00
    expect(at('2026-12-07T19:59:00Z').open).toBe(true) // Mon 21:59
    expect(at('2026-12-07T20:00:00Z').open).toBe(false) // Mon 22:00
  })

  it('names the next opening: today, tomorrow or a weekday', () => {
    expect(at('2026-12-07T03:00:00Z').text).toBe('Suljettu nyt – avaamme tänään klo 7') // Mon 5:00
    expect(at('2026-12-07T21:00:00Z').text).toBe('Suljettu nyt – avaamme huomenna klo 7') // Mon 23:00
    expect(at('2026-12-12T12:00:00Z').text).toBe('Suljettu nyt – avaamme ma klo 7') // Sat 14:00
    expect(at('2026-12-13T10:00:00Z').text).toBe('Suljettu nyt – avaamme huomenna klo 7') // Sun 12:00
  })

  it('follows summer time', () => {
    expect(at('2026-07-06T04:00:00Z').text).toBe('Halli auki nyt – suljemme klo 22') // Mon 7:00 EEST
    expect(at('2026-07-06T03:59:00Z').open).toBe(false) // Mon 6:59 EEST
  })
})
