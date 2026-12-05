/**
 * Pesusopimukset – the B2B page: recurring washes for company fleets. Secondary conversion goal:
 * a wash-contract inquiry (form preselected) or a call.
 */
import { Link } from 'react-router'
import { Check } from 'lucide-react'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { EmailLink } from '../core/media/links'
import { site } from '../core/runtime'
import { CallButton, QuoteButton, SectionHeading } from '../components/brand'
import { ContactBand, FaqList, PageHero, ReviewsBlock } from '../components/blocks'
import { contractFaq } from '../routes'

const fleet = ['Raskas kalusto', 'Kaikenkokoiset pakettiautot', 'Linja-autot', 'Matkailuautot', 'Työkoneet', 'Veneet']

const reasons = [
  {
    title: 'Toimivat kamerat ja hydrauliikka',
    text: 'Raskaan kaluston on oltava puhdas, jotta esimerkiksi kamerat ja hydrauliikkajärjestelmät toimivat kunnolla.',
  },
  {
    title: 'Hygieeniset kuormatilat',
    text: 'Elintarvikeautojen kuormatiloja pestään säännöllisesti ja tarvittaessa desinfioidaan.',
  },
  {
    title: 'Edustava kalusto',
    text: 'Autot ja koneet kulkevat yrityksen nimellä. Säännöllisesti pestynä kalusto näyttää siltä, että siitä pidetään huolta.',
  },
]

const tell = ['Montako ja millaisia ajoneuvoja pestään', 'Kuinka usein kalustoa halutaan pestä', 'Tarvitaanko sisäpesuja tai lisäpalveluja', 'Mihin aikaan pesut sopivat ajoihinne']

export function ContractsPage() {
  return (
    <>
      <PageHero
        eyebrow="Pesusopimukset yrityksille"
        title="Pesusopimus yrityksen kalustolle"
        lead={
          <p>
            Tarjoamme yrityksille jatkuvia pesusopimuksia. Kerro kalustostanne, niin suunnitellaan teille sopiva pesusopimus – raskaasta kalustosta
            pakettiautoihin ja työkoneisiin.
          </p>
        }
        image="sailioyhdistelma-aamu"
        imageAlt="Pesty valkoinen säiliöyhdistelmä aamuauringossa"
        imagePosition="70% 60%"
      >
        <QuoteButton tone="light" location="contracts_hero" to="/yhteystiedot?aihe=pesusopimus#lomake">
          Kysy pesusopimusta
        </QuoteButton>
        <CallButton tone="light" location="contracts_hero" label="Soita" />
      </PageHero>

      <section aria-labelledby="fleet-title" className="py-20 lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
          <div>
            <SectionHeading id="fleet-title" eyebrow="Sopimukseen sopii" title="Koko kalusto samaan sopimukseen" />
            <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {fleet.map((item) => (
                <li key={item} className="flex gap-3 border-b border-mist pb-3 text-lg">
                  <Check aria-hidden="true" className="mt-1 size-5 flex-none text-hall" strokeWidth={3} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="display-sm text-[clamp(1.6rem,3vw,2.3rem)] text-navy">Miksi säännöllinen pesu kannattaa</h2>
            <div className="mt-8 grid gap-8">
              {reasons.map((r) => (
                <div key={r.title} className="border-t-2 border-navy pt-5">
                  <h3 className="display-sm text-xl text-navy">{r.title}</h3>
                  <p className="mt-3 text-slate">{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="start-title" className="bg-ink py-20 text-white lg:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <SectionHeading id="start-title" tone="dark" eyebrow="Näin pääsette alkuun" title="Kerro kalustostanne – suunnitellaan sopimus yhdessä">
              <p>Sopimusasioissa voitte olla meihin yhteydessä sähköpostitse, puhelimitse tai lomakkeella. Kertokaa ainakin:</p>
            </SectionHeading>
            <ol className="mt-8 grid gap-4">
              {tell.map((item, i) => (
                <li key={item} className="flex items-baseline gap-4 text-lg">
                  <span aria-hidden="true" className="display-sm w-8 flex-none text-hall-light">
                    {i + 1}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <QuoteButton tone="light" location="contracts_start" to="/yhteystiedot?aihe=pesusopimus#lomake">
                Pyydä tarjous pesusopimuksesta
              </QuoteButton>
            </div>
            <p className="mt-6 text-steel">
              Tai kirjoita:{' '}
              <EmailLink email={site.business.email} location="contracts" className="link-dark font-semibold break-all" />
            </p>
          </div>
          <div className="slant-frame relative aspect-[4/5] max-h-[36rem] bg-navy-2 [--frame-h:26rem]" data-reveal="wipe">
            <ResponsiveImage
              name="pesuhalli-kyltti"
              alt="Clean Truck Centerin pesuhallin avoin ovi, PESU-kyltti ja perävaunu hallissa"
              fill
              sizes="(min-width: 1024px) 40vw, calc(100vw - 2.5rem)"
              imgClassName="h-full w-full object-cover"
              imgStyle={{ objectPosition: '50% 20%' }}
            />
          </div>
        </div>
      </section>

      <section aria-label="Asiakkaiden arviot" className="py-20 lg:py-24">
        <div className="wrap">
          <ReviewsBlock />
        </div>
      </section>

      <section aria-labelledby="contract-faq-title" className="bg-frost py-20 lg:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <SectionHeading id="contract-faq-title" eyebrow="Usein kysyttyä" title="Pesusopimus lyhyesti" />
            <p className="mt-8">
              <Link to="/palvelut" className="link-light font-semibold">
                Katso kaikki palvelut
              </Link>
            </p>
          </div>
          <FaqList items={contractFaq} />
        </div>
      </section>

      <ContactBand title="Kalusto puhtaaksi sovitusti – kysy pesusopimusta">
        Soita tai pyydä tarjous lomakkeella. Kerro kalustostanne ja toivotusta pesuvälistä, niin suunnitellaan teille sopiva pesusopimus.
      </ContactBand>
    </>
  )
}
