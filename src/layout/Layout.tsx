/**
 * Clean Truck Center layout: a navy header like the hall sign (white logo lockup, navigation and
 * the phone number), the footer with the "Konseptidemo" notice, and a mobile call bar.
 */
import { useEffect, useRef } from 'react'
import { Link, Outlet, useLocation } from 'react-router'
import { Menu, MessageCircle, Phone, X } from 'lucide-react'
import { Main, SkipLink } from '../core/a11y/landmarks'
import { DemoNotice } from '../core/demo/DemoNotice'
import { EmailLink, ExternalLink, PhoneLink, ctaClick } from '../core/media/links'
import { PrivacyLink } from '../core/privacy/PrivacyNotice'
import { useMainNav } from '../core/routing/hooks'
import { HomeLink, NavItemLink } from '../core/routing/links'
import { useDisclosure } from '../core/routing/useDisclosure'
import { useStickyHeaderOffset } from '../core/routing/useStickyHeaderOffset'
import { asset, site } from '../core/runtime'
import { RoadLine } from '../components/brand'
import { HoursList } from '../components/blocks'
import { links } from '../data/content'

const desktopLink = ({ isActive }: { isActive: boolean }) =>
  `relative block px-3 py-2 text-[0.95rem] font-semibold transition-colors after:absolute after:inset-x-3 after:-bottom-0.5 after:h-[3px] after:origin-left after:-skew-x-[10deg] after:bg-booth after:transition-transform ${
    isActive ? 'text-white after:scale-x-100' : 'text-steel hover:text-white after:scale-x-0 hover:after:scale-x-100'
  }`

const mobileLink = ({ isActive }: { isActive: boolean }) =>
  `flex min-h-14 items-center justify-between border-b border-navy-3 py-3 font-display text-2xl font-extrabold uppercase italic ${
    isActive ? 'text-white' : 'text-steel'
  }`

/** Reveals [data-reveal] elements once they scroll into view (IntersectionObserver only). */
function useReveals() {
  const { pathname } = useLocation()
  useEffect(() => {
    const items = [...document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-shown])')]
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.setAttribute('data-shown', ''))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-shown', '')
            observer.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    )
    items.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])
}

export function Layout() {
  const header = useRef<HTMLElement>(null)
  useStickyHeaderOffset(header)
  const nav = useMainNav()
  const menu = useDisclosure()
  useReveals()

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SkipLink />
      <header ref={header} className="sticky top-0 z-40 bg-navy text-white shadow-[0_1px_0_0_var(--color-navy-3)]">
        <div className="wrap flex h-[4.5rem] items-center justify-between gap-4 lg:h-20">
          <HomeLink className="-ml-1 flex flex-none items-center rounded-sm p-1">
            <img src={asset('brand/logo-horizontal-white.svg')} alt="" width={992} height={160} className="h-[1.85rem] w-auto min-[400px]:h-9 sm:h-10 lg:h-11" />
          </HomeLink>
          <nav aria-label="Päävalikko" data-nav="main" className="hidden lg:block">
            <ul className="flex items-center gap-1 xl:gap-2">
              {nav.map((item) => (
                <li key={item.to}>
                  <NavItemLink item={item} className={desktopLink} />
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <PhoneLink
              phone={site.business.phone}
              location="header"
              className="btn btn-light hidden min-h-11 px-5 py-2 text-[0.95rem] sm:inline-flex"
            >
              <Phone aria-hidden="true" className="size-4" strokeWidth={2.6} />
              {site.business.phone}
            </PhoneLink>
            <button
              {...menu.buttonProps}
              className="inline-flex min-h-11 items-center gap-2 rounded-sm px-3 py-2 font-display text-sm font-extrabold uppercase italic lg:hidden"
            >
              {menu.open ? <X aria-hidden="true" className="size-6" /> : <Menu aria-hidden="true" className="size-6" />}
              <span>{menu.open ? 'Sulje' : 'Valikko'}</span>
            </button>
          </div>
        </div>
        <nav
          {...menu.panelProps}
          aria-label="Mobiilivalikko"
          data-nav="mobile"
          className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-navy-3 bg-navy lg:hidden"
        >
          <div className="wrap pt-2 pb-8">
            <ul>
              {nav.map((item) => (
                <li key={item.to}>
                  <NavItemLink item={item} className={mobileLink} />
                </li>
              ))}
            </ul>
            <div className="mt-8 grid gap-4">
              <PhoneLink phone={site.business.phone} location="mobile_menu" className="btn btn-light w-full">
                <Phone aria-hidden="true" className="size-5" strokeWidth={2.4} />
                Soita {site.business.phone}
              </PhoneLink>
              <p className="text-steel">Ma–pe 7–22 · La 7–13 · Puhelinpäivystys ma–la 7–23</p>
            </div>
          </div>
        </nav>
      </header>

      <Main className="flex-1 focus:outline-none">
        <Outlet />
      </Main>

      <footer className="bg-ink text-steel">
        <div className="wrap grid gap-12 pt-16 pb-10 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div>
            <img src={asset('brand/logo-stacked-white.svg')} alt="Clean Truck Center" width={711} height={397} className="h-auto w-44" loading="lazy" />
            <p className="mt-6 max-w-xs">Raskaan kaluston pesupalvelut Joensuussa – lämmin, läpiajettava pesuhalli Lukkotiellä.</p>
          </div>
          <div>
            <h2 className="eyebrow text-hall-light">Yhteystiedot</h2>
            <ul className="mt-4 grid gap-2">
              <li>
                <PhoneLink phone={site.business.phone} location="footer" className="font-semibold text-white hover:underline" />
              </li>
              <li>
                <EmailLink email={site.business.email} location="footer" className="break-all text-white hover:underline" />
              </li>
              <li>
                <ExternalLink href={links.whatsapp} className="inline-flex items-center gap-2 text-white hover:underline" onClick={ctaClick('footer', 'whatsapp')}>
                  <MessageCircle aria-hidden="true" className="size-4" /> WhatsApp
                </ExternalLink>
              </li>
              <li className="pt-2">
                {site.business.address.street}
                <br />
                {site.business.address.postalCode} {site.business.address.city}
              </li>
            </ul>
          </div>
          <div>
            <h2 className="eyebrow text-hall-light">Aukioloajat</h2>
            <div className="mt-4">
              <HoursList tone="dark" showStatus={false} />
            </div>
          </div>
          <div>
            <h2 className="eyebrow text-hall-light">Sivut</h2>
            <ul className="mt-4 grid gap-2">
              {nav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-white hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/palvelut/raskas-kalusto" className="text-white hover:underline">
                  Raskaan kaluston pesu
                </Link>
              </li>
            </ul>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              <li>
                <ExternalLink href={links.facebook} className="link-dark">
                  Facebook
                </ExternalLink>
              </li>
              <li>
                <ExternalLink href={links.maps} className="link-dark">
                  Google Maps
                </ExternalLink>
              </li>
            </ul>
          </div>
        </div>
        <div className="wrap">
          <RoadLine className="text-navy-3" />
        </div>
        <div className="wrap flex flex-col gap-3 pt-6 pb-10 text-sm md:flex-row md:items-center md:justify-between">
          <p>
            © {site.business.legalName} · Y-tunnus {site.business.businessId}
          </p>
          <p className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <PrivacyLink className="text-white underline underline-offset-4" />
            <DemoNotice className="text-steel">– Hades Designin ehdotus uudeksi verkkosivustoksi, ei yrityksen virallinen sivusto.</DemoNotice>
          </p>
        </div>
      </footer>

      {/* Mobile call bar: one-thumb access to the company's booking channels. */}
      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-[1fr_auto] gap-2 border-t border-navy-3 bg-navy/95 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur md:hidden">
        <PhoneLink phone={site.business.phone} location="mobile_bar" className="btn btn-light min-h-12 w-full">
          <Phone aria-hidden="true" className="size-5" strokeWidth={2.4} />
          Soita {site.business.phone}
        </PhoneLink>
        <ExternalLink href={links.whatsapp} className="btn btn-ghost-light min-h-12 px-4" onClick={ctaClick('mobile_bar', 'whatsapp')}>
          <MessageCircle aria-hidden="true" className="size-5" />
          <span className="sr-only">WhatsApp-viesti</span>
        </ExternalLink>
      </div>
    </div>
  )
}
