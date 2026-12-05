/**
 * Reusable content blocks: FAQ, Google reviews, opening hours, the closing contact band and the
 * page hero for subpages.
 */
import type { ReactNode } from 'react'
import { Clock, Mail, MapPin, Navigation, Phone, Plus, Star } from 'lucide-react'
import { ResponsiveImage, type ImageName } from '../core/media/ResponsiveImage'
import { EmailLink, ExternalLink, PhoneLink, ctaClick } from '../core/media/links'
import { site } from '../core/runtime'
import { hours, links, phoneDuty, rating, reviews, type Faq } from '../data/content'
import { CallButton, QuoteButton, RoadLine, SectionHeading, WhatsAppLink } from './brand'
import { OpenStatus } from './OpenStatus'

export function FaqList({ items, tone = 'light' }: { items: readonly Faq[]; tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark'
  return (
    <div className={`divide-y border-y ${dark ? 'divide-navy-3 border-navy-3' : 'divide-mist border-mist'}`}>
      {items.map((item) => (
        <details key={item.question} className="group">
          <summary
            className={`flex min-h-16 list-none items-center justify-between gap-6 py-5 text-left text-lg font-semibold [&::-webkit-details-marker]:hidden ${dark ? 'text-white' : 'text-navy'}`}
          >
            <span>{item.question}</span>
            <Plus
              aria-hidden="true"
              className={`size-6 flex-none transition-transform duration-300 group-open:rotate-45 ${dark ? 'text-hall-light' : 'text-hall'}`}
              strokeWidth={2.5}
            />
          </summary>
          <p className={`max-w-3xl pb-6 ${dark ? 'text-steel' : 'text-slate'}`}>{item.answer}</p>
        </details>
      ))}
    </div>
  )
}

function Stars({ n, className = '' }: { n: number; className?: string }) {
  return (
    <span className={`inline-flex gap-0.5 ${className}`} aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <Star key={i} className="size-4 fill-booth text-booth" />
      ))}
    </span>
  )
}

/** Google reviews, quoted word for word, with the true overall rating and its source. */
export function ReviewsBlock({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark'
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-16">
      <div>
        <p className={`eyebrow ${dark ? 'text-hall-light' : 'text-hall-deep'}`}>Asiakkaat Googlessa</p>
        <p className={`display mt-4 text-[5.5rem] leading-none ${dark ? 'text-white' : 'text-navy'}`}>
          {rating.value}
          <span className="sr-only"> / 5 tähteä</span>
        </p>
        <Stars n={5} className="mt-3" />
        <p className={`mt-3 ${dark ? 'text-steel' : 'text-slate'}`}>
          Kaikkien {rating.count} Google-arvostelun keskiarvo, tarkistettu {rating.checked}.
        </p>
        <p className="mt-5">
          <ExternalLink href={links.reviews} className={dark ? 'link-dark font-semibold' : 'link-light font-semibold'}>
            Lue kaikki arvostelut Googlessa
          </ExternalLink>
        </p>
      </div>
      <div>
        <ul className="grid gap-6 md:grid-cols-2">
          {reviews.map((review) => (
            <li key={review.author}>
              <figure className={`relative h-full border-l-4 py-2 pl-6 ${dark ? 'border-hall' : 'border-navy'}`}>
                <Stars n={review.stars} />
                <span className="sr-only">{review.stars} / 5 tähteä</span>
                <blockquote className={`display-sm mt-4 text-2xl normal-case ${dark ? 'text-white' : 'text-navy'}`}>
                  <p>”{review.text}”</p>
                </blockquote>
                <figcaption className={`mt-4 text-sm ${dark ? 'text-steel' : 'text-slate'}`}>
                  <span className="font-semibold">{review.author}</span> · Google-arvostelu · {review.date}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className={`mt-8 text-sm ${dark ? 'text-steel' : 'text-slate'}`}>
          Arvostelut on poimittu sellaisinaan yrityksen Google-profiilista. Esillä on osa arvosteluista; keskiarvo ja määrä koskevat kaikkia
          arvosteluja.
        </p>
      </div>
    </div>
  )
}

export function HoursList({ tone = 'light', showStatus = true }: { tone?: 'light' | 'dark'; showStatus?: boolean }) {
  const dark = tone === 'dark'
  return (
    <div>
      <dl className="grid grid-cols-[auto_1fr] gap-x-8 gap-y-1.5">
        {hours.map((h) => (
          <div key={h.days} className="contents">
            <dt className={`font-semibold ${dark ? 'text-white' : 'text-navy'}`}>
              <abbr title={h.dayLong} className="no-underline">
                {h.days}
              </abbr>
            </dt>
            <dd className={dark ? 'text-steel' : 'text-slate'}>{h.time === 'suljettu' ? 'suljettu' : `klo ${h.time}`}</dd>
          </div>
        ))}
      </dl>
      <p className={`mt-3 ${dark ? 'text-steel' : 'text-slate'}`}>{phoneDuty}.</p>
      <p className={`mt-1 text-sm ${dark ? 'text-steel' : 'text-slate'}`}>Pyhäpäivinä aukioloajat voivat poiketa – kerromme poikkeuksista Facebookissa.</p>
      {showStatus ? <OpenStatus className={`mt-4 text-sm font-semibold ${dark ? 'text-white' : 'text-navy'}`} /> : null}
    </div>
  )
}

/** Closing call to action: the reason to call now, the ways to reach the hall and where it is. */
export function ContactBand({ title = 'Varaa pesuaika – soita ja sovitaan', children }: { title?: string; children?: ReactNode }) {
  return (
    <section aria-labelledby="contact-band-title" className="relative overflow-hidden bg-navy text-white">
      <div className="wrap grid gap-12 py-20 lg:grid-cols-[1.25fr_1fr] lg:py-28">
        <div>
          <p className="eyebrow text-hall-light">Pesuhalli Lukkotiellä</p>
          <h2 id="contact-band-title" className="display mt-4 text-[clamp(2.1rem,5vw,4rem)]">
            {title}
          </h2>
          <p className="mt-6 max-w-xl text-lg text-steel">
            {children ??
              'Kerro, mitä tuot pesuun ja milloin sinulle sopii, niin sovitaan aika. Kysy samalla lisäpalveluista tai pesusopimuksesta yrityksellesi.'}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <CallButton location="contact_band" />
            <QuoteButton location="contact_band" />
          </div>
          <p className="mt-6">
            <WhatsAppLink location="contact_band" className="link-dark inline-flex items-center gap-2 font-semibold" />
          </p>
        </div>
        <div className="grid content-start gap-8 border-t border-navy-3 pt-10 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
          <div>
            <h3 className="eyebrow flex items-center gap-2 text-hall-light">
              <Clock aria-hidden="true" className="size-4" /> Aukioloajat
            </h3>
            <div className="mt-4">
              <HoursList tone="dark" />
            </div>
          </div>
          <div>
            <h3 className="eyebrow flex items-center gap-2 text-hall-light">
              <MapPin aria-hidden="true" className="size-4" /> Käyntiosoite
            </h3>
            <p className="mt-4 text-lg font-semibold">
              {site.business.address.street}, {site.business.address.postalCode} {site.business.address.city}
            </p>
            <p className="mt-2">
              <ExternalLink href={links.directions} className="link-dark inline-flex items-center gap-2 font-semibold" onClick={ctaClick('contact_band', 'reittiohjeet', 'directions_click')}>
                <Navigation aria-hidden="true" className="size-4" />
                Katso reittiohjeet
              </ExternalLink>
            </p>
          </div>
        </div>
      </div>
      <RoadLine className="absolute bottom-0 left-0 translate-y-1/2 text-navy-3" />
    </section>
  )
}

/** Compact contact lines (phone, e-mail) used on light backgrounds. */
export function ContactLines({ location }: { location: string }) {
  return (
    <ul className="grid gap-3 text-lg">
      <li>
        <PhoneLink phone={site.business.phone} location={location} className="inline-flex items-center gap-3 font-semibold text-navy hover:underline">
          <Phone aria-hidden="true" className="size-5 text-hall" />
          {site.business.phone}
        </PhoneLink>
      </li>
      <li>
        <EmailLink email={site.business.email} location={location} className="inline-flex items-center gap-3 font-semibold break-all text-navy hover:underline">
          <Mail aria-hidden="true" className="size-5 flex-none text-hall" />
          {site.business.email}
        </EmailLink>
      </li>
    </ul>
  )
}

/** Hero of subpages: heading and lead on navy, a slanted authentic photo beside them. */
export function PageHero({
  eyebrow,
  title,
  lead,
  image,
  imageAlt,
  imagePosition = 'center',
  children,
}: {
  eyebrow: string
  title: string
  lead: ReactNode
  image?: ImageName
  imageAlt?: string
  imagePosition?: string
  children?: ReactNode
}) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className={`wrap grid items-center gap-10 pt-12 pb-16 lg:pt-16 lg:pb-20 ${image ? 'lg:grid-cols-[1.1fr_1fr]' : ''}`}>
        <div className="max-w-3xl">
          <p className="eyebrow text-hall-light">{eyebrow}</p>
          <h1 className="display mt-4 text-[clamp(2.2rem,5.6vw,4.4rem)]">{title}</h1>
          <RoadLine className="hero-road mt-6 max-w-56 text-hall" />
          <div className="mt-6 max-w-2xl text-lg text-steel sm:text-xl">{lead}</div>
          {children ? <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">{children}</div> : null}
        </div>
        {image ? (
          <div className="slant-frame relative aspect-[4/3] w-full bg-navy-2 [--frame-h:20rem] lg:[--frame-h:26rem]">
            <ResponsiveImage
              name={image}
              alt={imageAlt ?? ''}
              fill
              priority
              sizes="(min-width: 1024px) 44vw, calc(100vw - 2.5rem)"
              imgClassName="h-full w-full object-cover"
              imgStyle={{ objectPosition: imagePosition }}
            />
          </div>
        ) : null}
      </div>
    </section>
  )
}

export { SectionHeading }
