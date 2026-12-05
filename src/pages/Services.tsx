/**
 * Palvelut – overview: the three vehicle groups (each with its own page), the additional services
 * with anchors, how pricing works, a few authentic photos of washed vehicles and the FAQ.
 */
import { Link } from 'react-router'
import { SectionLink } from '../core/routing/links'
import { ArrowRight } from 'lucide-react'
import { ResponsiveImage, type ImageName } from '../core/media/ResponsiveImage'
import { CallButton, QuoteButton, SectionHeading } from '../components/brand'
import { ContactBand, FaqList, PageHero } from '../components/blocks'
import { extras } from '../data/content'
import { servicesFaq } from '../routes'

const groups: Array<{ to: string; title: string; text: string; list: string; image: ImageName; alt: string; position?: string }> = [
  {
    to: '/palvelut/raskas-kalusto',
    title: 'Raskas kalusto',
    text: 'Kuorma-autot ja yhdistelmät, säiliöautot sekä jäte-, sora-, maansiirto-, puutavara- ja lavettiautot. Myös konttien, perävaunujen ja säiliöiden sisäpesut.',
    list: 'Rekat · Säiliöautot · Jäteautot · Puutavara-autot',
    image: 'sailioyhdistelma-aamu',
    alt: 'Pesty valkoinen säiliöyhdistelmä aamuauringossa',
    position: '70% 60%',
  },
  {
    to: '/palvelut/linja-autot-ja-pakettiautot',
    title: 'Linja-autot ja pakettiautot',
    text: 'Linja-autojen pesut ja sisätilojen siivoukset sekä kaikenkokoiset pakettiautot ja matkailuautot.',
    list: 'Linja-autot · Pakettiautot · Matkailuautot',
    image: 'sahkobussi-sivu',
    alt: 'Pesty sähköbussi pesuhallin edessä',
  },
  {
    to: '/palvelut/tyokoneet-ja-veneet',
    title: 'Työkoneet ja veneet',
    text: 'Kaivinkoneet, metsäkoneet ja muut työkoneet sekä veneet ja trailerit.',
    list: 'Kaivinkoneet · Metsäkoneet · Veneet · Trailerit',
    image: 'metsakone-talvi',
    alt: 'Vihreä metsäkone pesuhallin edessä talvella',
    position: '30% 55%',
  },
]

const gallery: Array<{ image: ImageName; alt: string; caption: string; span?: string; frame: string; position?: string }> = [
  {
    image: 'yhdistelma-pilvet',
    alt: 'Pesty valkoinen täysperävaunuyhdistelmä pilvisen taivaan alla',
    caption: 'Täysperävaunuyhdistelmä pesun jälkeen',
    span: 'md:col-span-2',
    frame: 'aspect-[16/9]',
  },
  {
    image: 'bussi-sisatila',
    alt: 'Siivottu linja-auton sisätila: istuinrivit ja käytävä',
    caption: 'Linja-auton sisätilat siivottuina',
    span: 'md:row-span-2',
    frame: 'aspect-[4/3] md:aspect-auto md:flex-1',
    position: '50% 40%',
  },
  {
    image: 'kippiyhdistelma-iltarusko',
    alt: 'Pesty turkoosi kippiyhdistelmä sivulta kuvattuna auringonlaskussa',
    caption: 'Kippiyhdistelmä pesun jälkeen',
    frame: 'aspect-[16/9]',
  },
  {
    image: 'jouluauto-2025',
    alt: 'Valoin koristeltu punainen jouluauto pesuhallissa joulukuusen vieressä, edessä toimistokoira Vivi',
    caption: 'Joulukuu 2025: jouluauto kävi pesulla ennen kiertueensa jatkamista',
    frame: 'aspect-[16/9]',
    position: '50% 52%',
  },
]

export function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Palvelut"
        title="Pesupalvelut raskaalle kalustolle"
        lead={
          <p>
            Pesemme vahvalla ammattitaidolla kaikenlaiset raskaan kaluston ajoneuvot – ulkoa ja tarvittaessa sisältä. Lämmin, läpiajettava halli ja
            tehokas pesulinjasto tekevät pesusta sujuvan vuodenajasta riippumatta.
          </p>
        }
        image="kippiyhdistelma-iltarusko"
        imageAlt="Pesty turkoosi kippiyhdistelmä sivulta kuvattuna auringonlaskussa"
        imagePosition="72% 60%"
      >
        <CallButton location="services_hero" />
        <QuoteButton location="services_hero" />
      </PageHero>

      <nav aria-label="Tällä sivulla" className="border-b border-mist bg-white">
        <ul className="wrap flex flex-wrap gap-x-8 gap-y-2 py-4 text-sm font-semibold">
          {[
            ['ajoneuvot', 'Ajoneuvot'],
            ['lisapalvelut', 'Lisäpalvelut'],
            ['hinnat', 'Hinnat'],
            ['kysymykset', 'Usein kysyttyä'],
          ].map(([id, label]) => (
            <li key={id}>
              <SectionLink to={`/palvelut#${id}`} className="inline-flex min-h-11 items-center text-navy underline-offset-4 hover:underline">
                {label}
              </SectionLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* VEHICLE GROUPS */}
      <section id="ajoneuvot" tabIndex={-1} aria-labelledby="groups-title" className="py-20 focus:outline-none lg:py-28">
        <div className="wrap">
          <SectionHeading id="groups-title" eyebrow="Ajoneuvot" title="Valitse kalustosi" />
          <ul className="mt-12 grid gap-12">
            {groups.map((group, i) => (
              <li key={group.to} className="grid items-center gap-8 border-t border-mist pt-12 first:border-t-0 first:pt-0 md:grid-cols-2 md:gap-14">
                <div className={`slant-frame relative aspect-[16/10] bg-frost [--frame-h:16rem] md:[--frame-h:20rem] ${i % 2 ? 'md:order-2' : ''}`} data-reveal="wipe">
                  <ResponsiveImage
                    name={group.image}
                    alt={group.alt}
                    fill
                    sizes="(min-width: 768px) 45vw, calc(100vw - 2.5rem)"
                    imgClassName="h-full w-full object-cover"
                    imgStyle={{ objectPosition: group.position ?? 'center' }}
                  />
                </div>
                <div>
                  <p className="eyebrow text-hall-deep">{group.list}</p>
                  <h3 className="display-sm mt-3 text-[clamp(1.7rem,3.4vw,2.5rem)] text-navy">{group.title}</h3>
                  <p className="mt-4 text-lg text-slate">{group.text}</p>
                  <Link to={group.to} className="btn btn-navy mt-7">
                    {group.title} <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* EXTRAS */}
      <section id="lisapalvelut" tabIndex={-1} aria-labelledby="extras-title" className="bg-frost py-20 focus:outline-none lg:py-28">
        <div className="wrap">
          <SectionHeading id="extras-title" eyebrow="Lisäpalvelut" title="Pesun lisäksi">
            <p>Lisäpalvelut hoituvat samalla käynnillä. Kerro toiveistasi, kun sovit pesuajan.</p>
          </SectionHeading>
          <div className="mt-12 grid gap-x-12 gap-y-2 md:grid-cols-2">
            {extras.map((extra, i) => (
              <section key={extra.id} id={extra.id} aria-labelledby={`${extra.id}-title`} tabIndex={-1} className="border-t-2 border-navy py-7 focus:outline-none">
                <p aria-hidden="true" className="eyebrow text-hall-deep">
                  0{i + 1}
                </p>
                <h3 id={`${extra.id}-title`} className="display-sm mt-2 text-2xl text-navy">
                  {extra.title}
                </h3>
                <p className="mt-3 text-slate">{extra.text}</p>
              </section>
            ))}
          </div>
          <div className="mt-10">
            <QuoteButton tone="navy" location="services_extras" to="/yhteystiedot?aihe=lisapalvelu#lomake">
              Kysy lisäpalveluista
            </QuoteButton>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="hinnat" aria-labelledby="price-title" tabIndex={-1} className="py-20 focus:outline-none lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <SectionHeading id="price-title" eyebrow="Hinnat" title="Mistä pesun hinta muodostuu?">
            <p>Jokainen ajoneuvo ja jokainen pesu on vähän erilainen, joten hinta sovitaan pesun mukaan. Kysy hintaa – vastaamme mielellämme.</p>
          </SectionHeading>
          <div>
            <ul className="grid gap-5">
              {[
                ['Ajoneuvo ja sen koko', 'Pakettiauto, linja-auto ja täysperävaunuyhdistelmä ovat eri kokoluokkaa.'],
                ['Likaisuus ja jää', 'Jäisen auton sulatus voi viedä tunnin lisää, ja pitkään pesemättä ollut auto vaatii enemmän työtä.'],
                ['Pesutapa', 'Esimerkiksi säiliöautot ja puutavarayhdistelmät pestään käsin, koska harjakone ei sovi niille.'],
                ['Lisäpalvelut', 'Sisäpesut, hapotus, vahaus, teippien poisto ja sisätilojen siivous.'],
                ['Pesutiheys', 'Säännöllisille pesuille yrityksen kalustolle sovitaan pesusopimus.'],
              ].map(([title, text]) => (
                <li key={title} className="grid gap-1 border-b border-mist pb-5 sm:grid-cols-[13rem_1fr] sm:gap-6">
                  <span className="font-semibold text-navy">{title}</span>
                  <span className="text-slate">{text}</span>
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <CallButton tone="navy" location="services_price" label="Kysy hintaa puhelimitse" />
              <Link to="/yhteystiedot#lomake" className="link-light font-semibold">
                Pyydä tarjous lomakkeella
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section aria-labelledby="gallery-title" className="bg-navy py-20 text-white lg:py-28">
        <div className="wrap">
          <SectionHeading id="gallery-title" tone="dark" eyebrow="Hallista lähteneitä" title="Puhtaana takaisin tielle" />
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {gallery.map((item) => (
              <li key={item.image} className={item.span ?? ''}>
                <figure className="flex h-full flex-col">
                  <div className={`relative overflow-hidden bg-navy-2 ${item.frame}`} data-reveal="wipe">
                    <ResponsiveImage
                      name={item.image}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 768px) 30vw, calc(100vw - 2.5rem)"
                      imgClassName="h-full w-full object-cover"
                      imgStyle={{ objectPosition: item.position ?? 'center' }}
                    />
                  </div>
                  <figcaption className="mt-3 text-sm text-steel">{item.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section id="kysymykset" tabIndex={-1} aria-labelledby="faq-title" className="py-20 focus:outline-none lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <SectionHeading id="faq-title" eyebrow="Usein kysyttyä" title="Kysymyksiä pesusta">
            <p>Etkö löytänyt vastausta? Soita ja kysy – autamme mielellämme.</p>
          </SectionHeading>
          <FaqList items={servicesFaq} />
        </div>
      </section>

      <ContactBand />
    </>
  )
}
