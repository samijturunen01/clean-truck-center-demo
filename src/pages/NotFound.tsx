/**
 * 404 – "Väärä kaista": helps the visitor back to the right lane.
 */
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { CallButton, RoadLine } from '../components/brand'

const lanes = [
  { to: '/', label: 'Etusivu' },
  { to: '/palvelut', label: 'Palvelut' },
  { to: '/pesusopimus', label: 'Pesusopimukset' },
  { to: '/yhteystiedot', label: 'Yhteystiedot ja aukioloajat' },
]

export function NotFound() {
  return (
    <section className="bg-navy text-white">
      <div className="wrap grid gap-12 py-20 lg:grid-cols-[1.2fr_1fr] lg:py-28">
        <div>
          <p className="eyebrow text-hall-light">Virhe 404</p>
          <h1 className="display mt-4 text-[clamp(2.4rem,6.5vw,5rem)]">Väärä kaista – sivua ei löytynyt</h1>
          <RoadLine className="mt-6 max-w-64 text-hall" />
          <p className="mt-6 max-w-xl text-lg text-steel">
            Hakemaasi sivua ei ole olemassa tai se on siirretty. Valitse oikea kaista alta – tai soita, niin sovitaan pesuaika suoraan.
          </p>
          <div className="mt-9">
            <CallButton location="not_found" />
          </div>
        </div>
        <ul className="self-end border-t border-navy-3">
          {lanes.map((lane) => (
            <li key={lane.to} className="border-b border-navy-3">
              <Link to={lane.to} className="group flex min-h-16 items-center justify-between py-4 font-display text-2xl font-extrabold uppercase italic">
                {lane.label}
                <ArrowRight aria-hidden="true" className="size-6 text-hall-light transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
