/**
 * Yritys – who washes the trucks: the two Lauris, the hall at Lukkotie, Vivi, and what customers
 * say. Facts: Facebook (4.12.2023), Karjalan Heili (8.5.2024), company website.
 */
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { ExternalLink } from '../core/media/links'
import { asset, site } from '../core/runtime'
import { CallButton, RoadLine, SectionHeading } from '../components/brand'
import { ContactBand, PageHero, ReviewsBlock } from '../components/blocks'
import { links } from '../data/content'

const hall: Array<{ value: string; text: string; logo?: string }> = [
  { value: '30 m', text: 'Hallin pituus – läpiajettava, joten yhdistelmätkin ajetaan sisään ja ulos.' },
  { value: 'Lämmin', text: 'Pesut hoituvat sujuvasti vuodenajasta riippumatta, ja jäiset autot sulatetaan.' },
  {
    value: 'Kärcher',
    logo: 'brands/karcher-white.svg',
    text: 'Pesulinjasto: tehokas Kärcher-pesulinjasto, laadukkaat pesuvälineet ja erikoistyökalut kaikenlaiselle raskaalle kalustolle.',
  },
  { value: 'Käsityö', text: 'Harjakone on apuna, mutta paikat, joihin harja ei ulotu, pestään käsin.' },
]

export function CompanyPage() {
  return (
    <>
      <PageHero
        eyebrow="Yritys"
        title="Lukkotien rekkapesula, uudet yrittäjät"
        lead={
          <p>
            Clean Truck Center Oy jatkoi joulukuun 2023 alusta Clean Cart Oy:n pesulaliiketoimintaa Joensuun Lukkotiellä. Toiminta jatkui
            keskeytyksettä, ja tutun pesumiehen rinnalle tuli toinen yrittäjä.
          </p>
        }
        image="imuauto-halli"
        imageAlt="Toimistokoira Vivi istuu lumisella pihalla pestyn imuauton edessä, taustalla pesuhallin sininen ovi ja kyltti"
        imagePosition="55% 65%"
      />

      <section aria-labelledby="story-title" className="py-20 lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <SectionHeading id="story-title" eyebrow="Keitä me olemme" title="Kaksi Lauria ja tuttu halli" />
          <div className="grid gap-5 text-lg text-slate">
            <p>
              Clean Truck Centerin omistavat puoliksi <strong className="text-navy">Lauri Leskinen</strong> ja{' '}
              <strong className="text-navy">Lauri Huttunen</strong>. Leskinen on pessyt raskasta kalustoa Lukkotien hallissa jo kymmenisen vuotta.
              Kun edellinen yrittäjä jäi eläkkeelle, hän tarjosi yritystä Leskiselle – ja Leskinen pyysi pitkäaikaisen ystävänsä mukaan.
            </p>
            <p>
              Lukkotien rekkapesula on palvellut raskasta kalustoa jo yli 15 vuotta, ja sillä on vakiintunut asiakaskunta. Puhelinnumero on pysynyt
              samana, joten tutut asiakkaat tavoittavat meidät edelleen numerosta {site.business.phone}.
            </p>
            <p>
              Hallin edessä on vastaanotto, jossa toimistokoira Vivi tervehtii jokaista tulijaa. Asiakkaat Googlessa kehuvat erityisesti lopputulosta ja
              asiakaspalvelua.
            </p>
            <p className="text-base">
              Karjalan Heili kävi tekemässä pesulastamme jutun keväällä 2024:{' '}
              <ExternalLink href={links.heiliArticle} className="link-light font-semibold">
                lue juttu Karjalan Heilistä
              </ExternalLink>
              .
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="hall-title" className="bg-navy py-20 text-white lg:py-28">
        <div className="wrap">
          <SectionHeading id="hall-title" tone="dark" eyebrow="Pesuhalli" title="Tilava, lämmin ja läpiajettava" />
          <dl className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {hall.map((item) => (
              <div key={item.value} className="flex flex-col-reverse">
                <dt className="mt-3 text-steel">{item.text}</dt>
                <dd className="display flex h-[clamp(2.2rem,4vw,3.2rem)] items-center text-[clamp(2.2rem,4vw,3.2rem)] normal-case">
                  {item.logo ? <img src={asset(item.logo)} alt={item.value} width={100} height={26} className="h-[0.78em] w-auto" loading="lazy" /> : item.value}
                </dd>
              </div>
            ))}
          </dl>
          <RoadLine reveal className="mt-14 text-navy-3" />
        </div>
      </section>

      <section aria-labelledby="sign-title" className="py-20 lg:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div className="slant-frame relative aspect-[4/5] max-h-[36rem] bg-frost [--frame-h:26rem]" data-reveal="wipe">
            <ResponsiveImage
              name="pesuhalli-kyltti"
              alt="Clean Truck Centerin pesuhallin avoin ovi, PESU-kyltti ja perävaunu hallissa"
              fill
              sizes="(min-width: 1024px) 40vw, calc(100vw - 2.5rem)"
              imgClassName="h-full w-full object-cover"
              imgStyle={{ objectPosition: '50% 20%' }}
            />
          </div>
          <div>
            <SectionHeading id="sign-title" eyebrow="Löydät meidät" title="Kyltin alta sisään">
              <p>
                Pesuhalli on Joensuussa osoitteessa {site.business.address.street}. Hallin ovesta näet kyltin: Clean Truck Center – Pesu. Soita ennen
                tuloa, niin halli on vapaana, kun tulet.
              </p>
            </SectionHeading>
            <div className="mt-9">
              <CallButton tone="navy" location="company_sign" />
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Asiakkaiden arviot" className="bg-frost py-20 lg:py-24">
        <div className="wrap">
          <ReviewsBlock />
        </div>
      </section>

      <ContactBand />
    </>
  )
}
