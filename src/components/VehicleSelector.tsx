/**
 * "Mitä tuot pesuun?" – the visitor picks their vehicle type and sees how it is washed, what can
 * be added and where to go next (service page or a quote request with the vehicle preselected).
 * Accessible tabs: arrow keys, Home/End; every panel is in the prerendered HTML.
 * Hover preview (mouse only): pointing at a tab shows its panel without selecting it; leaving the
 * selector returns to the selected tab. Click, tap or the keyboard selects.
 */
import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Check } from 'lucide-react'
import { track } from '../core/analytics'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { ctaClick } from '../core/media/links'
import { vehicles, type VehicleId } from '../data/content'
import { CallButton } from './brand'

/** Vehicle id → value of the form's "Mitä pestään?" field (src/forms.ts). */
export const vehicleFormValue: Record<VehicleId, string> = {
  yhdistelmat: 'rekka',
  sailioautot: 'sailioauto',
  tyomaa: 'tyomaa-auto',
  'linja-autot': 'linja-auto',
  pakettiautot: 'pakettiauto',
  tyokoneet: 'tyokone',
  veneet: 'vene',
}

export function VehicleSelector() {
  const [active, setActive] = useState(0)
  const [preview, setPreview] = useState<number | null>(null)
  const tabs = useRef<Array<HTMLButtonElement | null>>([])
  const hoverTimer = useRef<number | undefined>(undefined)
  const base = useId()
  const shown = preview ?? active

  useEffect(() => () => window.clearTimeout(hoverTimer.current), [])

  // A short intent delay so sweeping the pointer across the list does not flash every panel.
  const startPreview = (index: number) => (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return
    window.clearTimeout(hoverTimer.current)
    hoverTimer.current = window.setTimeout(() => setPreview(index), 90)
  }
  const cancelPreviewTimer = () => window.clearTimeout(hoverTimer.current)
  const endPreview = () => {
    window.clearTimeout(hoverTimer.current)
    setPreview(null)
  }

  const select = (index: number, focus = false) => {
    window.clearTimeout(hoverTimer.current)
    setPreview(null)
    setActive(index)
    track('service_interest', { service: vehicles[index].id, location: 'vehicle_selector' })
    if (focus) tabs.current[index]?.focus()
  }

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const last = vehicles.length - 1
    const next = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: last }[event.key]
    if (next === undefined) return
    event.preventDefault()
    select((next + vehicles.length) % vehicles.length, true)
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-14" onPointerLeave={endPreview}>
      <div role="tablist" aria-label="Ajoneuvotyypit" aria-orientation="vertical" className="flex flex-wrap gap-2 lg:flex-col lg:gap-0">
        {vehicles.map((v, i) => {
          const selected = i === active
          const previewed = !selected && i === preview
          return (
            <button
              key={v.id}
              ref={(el) => {
                tabs.current[i] = el
              }}
              role="tab"
              type="button"
              id={`${base}-tab-${v.id}`}
              aria-selected={selected}
              aria-controls={`${base}-panel-${v.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(i)}
              onPointerEnter={startPreview(i)}
              onPointerLeave={cancelPreviewTimer}
              onKeyDown={onKeyDown}
              className={`group relative flex min-h-11 items-center gap-3 text-left font-semibold transition-colors max-lg:rounded-sm max-lg:border-2 max-lg:px-4 max-lg:py-2 lg:min-h-14 lg:border-b lg:border-mist lg:py-3 lg:pr-2 lg:text-lg ${
                selected
                  ? 'text-navy max-lg:border-navy max-lg:bg-navy max-lg:text-white'
                  : previewed
                    ? 'text-navy max-lg:border-navy'
                    : 'text-slate hover:text-navy max-lg:border-mist'
              }`}
            >
              <span
                aria-hidden="true"
                className={`hidden h-[5px] -skew-x-[10deg] transition-all duration-300 lg:block ${selected ? 'w-8 bg-navy' : previewed ? 'w-5 bg-hall' : 'w-0 bg-navy group-hover:w-3'}`}
              />
              <span className="max-lg:hidden">{v.label}</span>
              <span className="lg:hidden">{v.short}</span>
            </button>
          )
        })}
      </div>

      {vehicles.map((v, i) => (
        <div
          key={v.id}
          role="tabpanel"
          id={`${base}-panel-${v.id}`}
          aria-labelledby={`${base}-tab-${v.id}`}
          hidden={i !== shown}
          className="grid gap-8 md:grid-cols-[1.05fr_1fr] md:items-start"
        >
          <div className="slant-frame relative aspect-[6/5] bg-frost [--frame-h:16rem] md:[--frame-h:22rem]">
            <ResponsiveImage
              name={v.image}
              alt={v.imageAlt}
              fill
              sizes="(min-width: 1280px) 32vw, (min-width: 768px) 42vw, calc(100vw - 2.5rem)"
              imgClassName="h-full w-full object-cover"
              imgStyle={{ objectPosition: v.image === 'pesuhalli-kyltti' ? '50% 12%' : 'center' }}
            />
          </div>
          <div>
            <h3 className="display-sm text-3xl text-navy">{v.label}</h3>
            <p className="mt-4 text-lg text-slate">{v.lead}</p>
            <ul className="mt-6 grid gap-3">
              {v.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <Check aria-hidden="true" className="mt-1 size-5 flex-none text-hall" strokeWidth={3} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <CallButton tone="navy" location={`vehicle_${v.id}`} label="Soita ja varaa aika" />
              <Link
                to={`/yhteystiedot?ajoneuvo=${vehicleFormValue[v.id]}#lomake`}
                className="link-light inline-flex items-center gap-2 font-semibold"
                onClick={ctaClick(`vehicle_${v.id}`, 'tarjous')}
              >
                Pyydä tarjous
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
            <p className="mt-6">
              <Link to={v.page} className="link-light font-semibold">
                Lue lisää: {v.page.includes('raskas') ? 'raskaan kaluston pesut' : v.page.includes('linja') ? 'linja-autot ja pakettiautot' : 'työkoneet ja veneet'}
              </Link>
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
