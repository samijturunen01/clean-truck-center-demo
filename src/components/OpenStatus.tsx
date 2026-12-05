/**
 * "Auki nyt" status from the verified opening hours, in Finnish time. Rendered only in the browser
 * (the prerendered HTML cannot know the visitor's moment), so hydration stays consistent.
 * Public holidays are not known in advance: the hours block next to it says so.
 */
import { useEffect, useState } from 'react'
import { schedule } from '../data/content'

const DAY_NAMES = ['su', 'ma', 'ti', 'ke', 'to', 'pe', 'la']
const WEEKDAY_INDEX: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }

function helsinkiNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Europe/Helsinki',
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(date)
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? ''
  return { day: WEEKDAY_INDEX[get('weekday')] ?? 0, hour: Number(get('hour')) + Number(get('minute')) / 60 }
}

export function openState(date = new Date()): { open: boolean; text: string } {
  const { day, hour } = helsinkiNow(date)
  const today = schedule[day]
  if (today && hour >= today[0] && hour < today[1]) return { open: true, text: `Halli auki nyt – suljemme klo ${today[1]}` }
  if (today && hour < today[0]) return { open: false, text: `Suljettu nyt – avaamme tänään klo ${today[0]}` }
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7
    const next = schedule[d]
    if (next) return { open: false, text: `Suljettu nyt – avaamme ${i === 1 ? 'huomenna' : DAY_NAMES[d]} klo ${next[0]}` }
  }
  return { open: false, text: 'Suljettu nyt' }
}

export function OpenStatus({ className = '' }: { className?: string }) {
  const [state, setState] = useState<{ open: boolean; text: string } | null>(null)
  useEffect(() => {
    const update = () => setState(openState())
    update()
    const timer = window.setInterval(update, 60_000)
    return () => window.clearInterval(timer)
  }, [])
  return (
    <p className={`inline-flex min-h-6 items-center gap-2 ${className}`} aria-live="off">
      {state ? (
        <>
          <span aria-hidden="true" className={`inline-block size-2.5 rotate-45 ${state.open ? 'bg-booth' : 'bg-steel/60'}`} />
          <span>{state.text}</span>
        </>
      ) : null}
    </p>
  )
}
