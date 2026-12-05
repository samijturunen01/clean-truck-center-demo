/**
 * Small brand primitives: the road-line motif from the logo, section headings and the CTA set.
 */
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { MessageCircle, Phone } from 'lucide-react'
import { ExternalLink, PhoneLink, ctaClick } from '../core/media/links'
import { site } from '../core/runtime'
import { links } from '../data/content'

/** The ground line under the logo's truck: dot – line – dot – diamond. Decorative. */
export function RoadLine({ className = '', reveal = false }: { className?: string; reveal?: boolean }) {
  return (
    <div className={`road-line ${className}`} aria-hidden="true" {...(reveal ? { 'data-reveal': 'draw' } : {})}>
      <span className="rl-dot" />
      <span className="rl-bar" />
      <span className="rl-dot" />
      <span className="rl-end" />
    </div>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  children,
  tone = 'light',
  id,
  as: Tag = 'h2',
  className = '',
}: {
  eyebrow?: string
  title: ReactNode
  children?: ReactNode
  tone?: 'light' | 'dark'
  id?: string
  as?: 'h1' | 'h2'
  className?: string
}) {
  const dark = tone === 'dark'
  return (
    <div className={`max-w-3xl ${className}`}>
      {eyebrow ? <p className={`eyebrow ${dark ? 'text-hall-light' : 'text-hall-deep'}`}>{eyebrow}</p> : null}
      <Tag id={id} className={`display-sm mt-3 text-[clamp(1.85rem,4.2vw,3.1rem)] ${dark ? 'text-white' : 'text-navy'}`}>
        {title}
      </Tag>
      <RoadLine reveal className={`mt-5 max-w-40 ${dark ? 'text-hall' : 'text-navy'}`} />
      {children ? <div className={`mt-6 text-lg ${dark ? 'text-steel' : 'text-slate'}`}>{children}</div> : null}
    </div>
  )
}

/** Primary CTA: call to book a wash time (the company's own booking channel). */
export function CallButton({ tone = 'light', location, label }: { tone?: 'light' | 'navy'; location: string; label?: string }) {
  return (
    <PhoneLink phone={site.business.phone} location={location} className={`btn ${tone === 'light' ? 'btn-light' : 'btn-navy'}`}>
      <Phone aria-hidden="true" className="size-5" strokeWidth={2.4} />
      {label ? (
        <span>{label}</span>
      ) : (
        <span>
          Soita <span className="whitespace-nowrap">{site.business.phone}</span>
        </span>
      )}
    </PhoneLink>
  )
}

export function QuoteButton({
  tone = 'ghost-light',
  location,
  to = '/yhteystiedot#lomake',
  children = 'Pyydä tarjous',
}: {
  tone?: 'ghost-light' | 'ghost-navy' | 'navy' | 'light'
  location: string
  to?: string
  children?: ReactNode
}) {
  return (
    <Link to={to} className={`btn btn-${tone}`} onClick={ctaClick(location, 'pyyda_tarjous')}>
      {children}
    </Link>
  )
}

export function WhatsAppLink({ className, location, children }: { className?: string; location: string; children?: ReactNode }) {
  return (
    <ExternalLink href={links.whatsapp} className={className} onClick={ctaClick(location, 'whatsapp')}>
      {children ?? (
        <>
          <MessageCircle aria-hidden="true" className="size-5" />
          <span>Laita viesti WhatsAppissa</span>
        </>
      )}
    </ExternalLink>
  )
}
