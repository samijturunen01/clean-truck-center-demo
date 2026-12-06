/**
 * Yhteystiedot – the quote form is the first content after the page heading; then the booking
 * channels the company already uses (phone, WhatsApp, e-mail, Messenger), hours, the hall on a
 * click-to-load map and company details.
 * The form can be preselected from links: ?ajoneuvo=<vehicle> and ?aihe=<topic>.
 */
import { useMemo } from 'react'
import { useLocation } from 'react-router'
import { Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react'
import type { FormValues } from '../core/forms/types'
import { useIsClient } from '../core/hooks/useIsClient'
import { ClickToLoadEmbed } from '../core/media/ClickToLoadEmbed'
import { EmailLink, ExternalLink, PhoneLink, ctaClick } from '../core/media/links'
import { site } from '../core/runtime'
import { RoadLine, SectionHeading } from '../components/brand'
import { FaqList, HoursList, PageHero } from '../components/blocks'
import { InquiryForm } from '../components/InquiryForm'
import { OpenStatus } from '../components/OpenStatus'
import { links, phoneDuty } from '../data/content'
import { topicOptions, vehicleOptions } from '../forms'
import { contactFaq } from '../routes'

/** Reads the preselection from the URL once hydrated (the prerendered HTML has none). */
function usePreset(): Partial<FormValues> | undefined {
  const isClient = useIsClient()
  const { search } = useLocation()
  return useMemo(() => {
    if (!isClient) return undefined
    const params = new URLSearchParams(search)
    const vehicle = params.get('ajoneuvo') ?? ''
    const topic = params.get('aihe') ?? ''
    const values: Partial<FormValues> = {}
    if (vehicleOptions.some((o) => o.value === vehicle)) values.vehicle = vehicle
    if (topicOptions.some((o) => o.value === topic)) values.topic = topic
    else if (values.vehicle) values.topic = 'kertapesu'
    return Object.keys(values).length ? values : undefined
  }, [isClient, search])
}

const card = 'group flex h-full flex-col gap-3 border-t-4 bg-white p-6 shadow-[0_1px_0_0_var(--color-mist)] transition-colors'

export function ContactPage() {
  const preset = usePreset()
  return (
    <>
      <PageHero
        eyebrow="Yhteystiedot"
        title="Yhteystiedot ja pesuajan varaus"
        lead={
          <p>
            Pesuaika sovitaan helpoimmin puhelimessa – soita rohkeasti. Voit myös laittaa viestiä WhatsAppissa tai sähköpostilla, tai pyytää tarjouksen
            lomakkeella.
          </p>
        }
      >
        <OpenStatus className="font-semibold text-white" />
      </PageHero>

      <section id="lomake" aria-labelledby="form-title" tabIndex={-1} className="bg-frost py-12 focus:outline-none lg:py-20">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <SectionHeading id="form-title" eyebrow="Tarjouspyyntö" title="Pyydä tarjous tai kysy pesuaikaa">
            <p>Kerro, mitä pestään ja milloin sinulle sopisi. Jos asialla on kiire, soita – pesuaika sovitaan nopeimmin puhelimessa.</p>
            <p className="mt-4">Yrityksille suunnittelemme myös jatkuvan pesusopimuksen – valitse silloin aiheeksi pesusopimus.</p>
          </SectionHeading>
          <div className="bg-white p-6 shadow-[0_1px_0_0_var(--color-mist)] sm:p-10">
            <InquiryForm key={preset ? JSON.stringify(preset) : 'empty'} initialValues={preset} />
          </div>
        </div>
      </section>

      <section aria-label="Yhteydenottotavat" className="bg-frost">
        <ul className="wrap grid gap-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <li>
            <PhoneLink phone={site.business.phone} location="contact_card" className={`${card} border-navy hover:bg-navy hover:text-white`}>
              <Phone aria-hidden="true" className="size-6 text-hall group-hover:text-hall-light" />
              <span className="eyebrow text-slate group-hover:text-steel">Soita – nopein tapa</span>
              <span className="display-sm text-2xl">{site.business.phone}</span>
              <span className="text-sm text-slate group-hover:text-steel">{phoneDuty}</span>
            </PhoneLink>
          </li>
          <li>
            <ExternalLink href={links.whatsapp} className={`${card} border-hall hover:bg-navy hover:text-white`} onClick={ctaClick('contact_card', 'whatsapp')}>
              <MessageCircle aria-hidden="true" className="size-6 text-hall group-hover:text-hall-light" />
              <span className="eyebrow text-slate group-hover:text-steel">WhatsApp</span>
              <span className="display-sm text-2xl">Lähetä viesti</span>
              <span className="text-sm text-slate group-hover:text-steel">Samaan numeroon</span>
            </ExternalLink>
          </li>
          <li>
            <EmailLink email={site.business.email} location="contact_card" className={`${card} border-hall hover:bg-navy hover:text-white`}>
              <Mail aria-hidden="true" className="size-6 text-hall group-hover:text-hall-light" />
              <span className="eyebrow text-slate group-hover:text-steel">Sähköposti</span>
              <span className="font-semibold break-all">{site.business.email}</span>
              <span className="text-sm text-slate group-hover:text-steel">Myös pesusopimusasiat</span>
            </EmailLink>
          </li>
          <li>
            <ExternalLink href={links.messenger} className={`${card} border-hall hover:bg-navy hover:text-white`} onClick={ctaClick('contact_card', 'messenger')}>
              <MessageCircle aria-hidden="true" className="size-6 text-hall group-hover:text-hall-light" />
              <span className="eyebrow text-slate group-hover:text-steel">Facebook Messenger</span>
              <span className="display-sm text-2xl">Viesti Facebookissa</span>
              <span className="text-sm text-slate group-hover:text-steel">Clean Truck Center Oy</span>
            </ExternalLink>
          </li>
        </ul>
      </section>

      <section aria-labelledby="visit-title" className="py-20 lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <SectionHeading id="visit-title" eyebrow="Käyntiosoite" title={`${site.business.address.street}, ${site.business.address.city}`}>
              <p>Pesuhalli on Joensuun Lukkotiellä. Hallin ovessa on kyltti: Clean Truck Center – Pesu.</p>
            </SectionHeading>
            <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <h3 className="eyebrow text-hall-deep">Aukioloajat</h3>
                <div className="mt-4">
                  <HoursList />
                </div>
              </div>
              <div>
                <h3 className="eyebrow text-hall-deep">Yritys</h3>
                <dl className="mt-4 grid gap-1 text-slate">
                  <div>
                    <dt className="sr-only">Virallinen nimi</dt>
                    <dd className="font-semibold text-navy">{site.business.legalName}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt>Y-tunnus</dt>
                    <dd>{site.business.businessId}</dd>
                  </div>
                  <div>
                    <dt className="sr-only">Käyntiosoite</dt>
                    <dd>
                      {site.business.address.street}, {site.business.address.postalCode} {site.business.address.city}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
          <div>
            <ClickToLoadEmbed
              title="Kartta: Clean Truck Center Oy, Lukkotie 9, Joensuu"
              src={links.mapEmbed}
              buttonLabel="Näytä kartta"
              className="relative grid aspect-[4/3] w-full place-items-center overflow-hidden bg-navy text-white sm:aspect-[16/10]"
              frameClassName="absolute inset-0 h-full w-full border-0"
              buttonClassName="btn btn-light relative z-10"
            >
              <div aria-hidden="true" className="absolute inset-0 opacity-60">
                <RoadLine className="absolute top-[38%] left-[-5%] w-[110%] -rotate-[10deg] text-navy-3" />
                <RoadLine className="absolute top-[64%] left-[-5%] w-[110%] rotate-[4deg] text-navy-3" />
              </div>
              <div className="relative z-10 -mb-24 grid justify-items-center gap-2 px-6 text-center">
                <MapPin aria-hidden="true" className="size-9 text-booth" />
                <p className="display-sm text-2xl">{site.business.address.street}, Joensuu</p>
                <p className="max-w-sm text-sm text-steel">Kartta ladataan Google Mapsista vasta, kun avaat sen.</p>
              </div>
            </ClickToLoadEmbed>
            <div className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
              <ExternalLink href={links.directions} className="link-light inline-flex items-center gap-2 font-semibold" onClick={ctaClick('contact_map', 'reittiohjeet', 'directions_click')}>
                <Navigation aria-hidden="true" className="size-4" /> Katso reittiohjeet
              </ExternalLink>
              <ExternalLink href={links.maps} className="link-light inline-flex items-center gap-2 font-semibold" onClick={ctaClick('contact_map', 'google_maps', 'directions_click')}>
                <MapPin aria-hidden="true" className="size-4" /> Avaa Google Mapsissa
              </ExternalLink>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="contact-faq-title" className="py-20 lg:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <SectionHeading id="contact-faq-title" eyebrow="Usein kysyttyä" title="Ennen kuin tulet" />
          <FaqList items={contactFaq} />
        </div>
      </section>
    </>
  )
}
