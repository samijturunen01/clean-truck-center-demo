/**
 * Etusivu – "Pesulinja". Oversized headline first, then the wash lane: four slanted panels of
 * authentic washed vehicles on the logo's ground line. Signature moment "Läpiajo": the ground line
 * draws itself and a light sweeps through the panels once (CSS, html.intro), ≈1.4 s.
 */
import { useEffect } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Star } from 'lucide-react'
import { endIntro, hasIntro } from '../core/intro'
import { ResponsiveImage, type ImageName } from '../core/media/ResponsiveImage'
import { ctaClick } from '../core/media/links'
import { CallButton, QuoteButton, RoadLine, SectionHeading, WhatsAppLink } from '../components/brand'
import { ContactBand, ReviewsBlock } from '../components/blocks'
import { OpenStatus } from '../components/OpenStatus'
import { VehicleSelector } from '../components/VehicleSelector'
import { extras, rating } from '../data/content'

const lane: Array<{ image: ImageName; alt: string; label: string; position?: string }> = [
  { image: 'lane-yhdistelma', alt: 'Pesty valkoinen täysperävaunuyhdistelmä pilvisen taivaan alla', label: 'Yhdistelmät' },
  { image: 'lane-sailio', alt: 'Pesty valkoinen säiliöyhdistelmä aamuauringossa', label: 'Säiliöautot' },
  { image: 'lane-kippi', alt: 'Pesty turkoosi kippiyhdistelmä auringonlaskussa', label: 'Sora- ja kippiautot' },
  { image: 'lane-metsakone', alt: 'Vihreä metsäkone pesuhallin edessä talvella', label: 'Työkoneet' },
]

const facts = [
  { value: '30 m', text: 'pitkä, lämmin ja läpiajettava pesuhalli' },
  { value: '≈ 1 h', text: 'yhdistelmän ulkopesu yleensä' },
  { value: '7–22', text: 'auki arkisin, lauantaisin 7⁠–⁠13' }, // word joiners: the time range never breaks at the dash
  { value: rating.value, text: `Google-arvio, ${rating.count} arvostelua`, star: true },
]

const steps = [
  { title: 'Soita tai laita viesti', text: 'Kerro, mitä tuot pesuun. Sovitaan aika, joka sopii ajoihisi.' },
  { title: 'Aja lämpimään halliin', text: 'Läpiajettavassa hallissa pesu onnistuu vuodenajasta riippumatta. Jäinen auto sulatetaan ensin.' },
  { title: 'Puhtaana takaisin tielle', text: 'Yhdistelmän ulkopesu kestää yleensä noin tunnin. Jää ja kova lika pidentävät pesua.' },
]

export function HomePage() {
  // The signature moment lasts ≈1.4 s; then the intro class goes (it never replays in-app).
  useEffect(() => {
    if (!hasIntro()) return
    const timer = window.setTimeout(endIntro, 1500)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <>
      {/* HERO */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden bg-navy text-white">
        {/* One grid: text, wash lane, aside. The lane comes straight after the CTAs on every width,
            so the photos are part of the first screen; the aside sits beside the text on desktop
            and after the lane on phones. */}
        <div className="wrap grid gap-8 pt-8 sm:pt-10 lg:grid-cols-[1fr_17rem] lg:items-end lg:gap-x-14 lg:gap-y-10 lg:pt-12 xl:grid-cols-[1fr_19rem]">
          <div>
            <p className="eyebrow text-hall-light">
              <span className="max-sm:hidden">Lämmin, läpiajettava pesuhalli · </span>Lukkotie 9, Joensuu
            </p>
            <h1 id="hero-title" className="display mt-4 text-[clamp(2.2rem,min(5.6vw,9.5svh),5rem)]">
              Raskaan kaluston pesut Joensuussa
            </h1>
            <p className="mt-4 max-w-2xl text-base text-steel sm:mt-5 sm:text-lg">
              Rekat, yhdistelmät, säiliöautot, linja-autot, pakettiautot ja työkoneet puhtaiksi lämpimässä hallissa vuodenajasta riippumatta.
              Yhdistelmän ulkopesu kestää yleensä noin tunnin.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 sm:mt-7">
              <CallButton location="hero" />
              <QuoteButton location="hero" />
            </div>
          </div>
          <aside aria-label="Aukiolo ja arviot" className="grid gap-4 border-t border-navy-3 pt-6 text-sm max-lg:order-last lg:border-t-0 lg:border-l lg:pt-0 lg:pb-2 lg:pl-8">
            <p className="flex items-center gap-2 text-base">
              <Star aria-hidden="true" className="size-5 fill-booth text-booth" />
              <span>
                <strong className="font-display text-xl font-extrabold italic">{rating.value}</strong> Google-arvio · {rating.count} arvostelua
              </span>
            </p>
            <p className="text-steel">
              Ma–pe 7–22 · La 7–13
              <br />
              Puhelinpäivystys ma–la 7–23
            </p>
            <OpenStatus className="font-semibold text-white" />
            <WhatsAppLink location="hero" className="link-dark inline-flex items-center gap-2 font-semibold" />
          </aside>

          {/* The wash lane – its height follows the viewport height on desktop so it fits the first screen. */}
          <div className="lg:col-span-2">
          <ul className="flex [--frame-h:9rem] sm:[--frame-h:12rem] lg:[--frame-h:clamp(10rem,calc(100svh-35rem),17rem)]" aria-label="Meillä pestyä kalustoa">
            {lane.map((item, i) => (
              <li
                key={item.image}
                className={`min-w-0 flex-1 ${i > 0 ? 'ml-[calc(var(--frame-h)*-0.1763+0.6rem)]' : ''} ${i === 2 ? 'max-sm:hidden' : ''} ${i === 3 ? 'max-lg:hidden' : ''}`}
              >
                <figure>
                  <div className="lane-panel slant-frame relative h-[var(--frame-h)] overflow-hidden bg-navy-2" style={{ ['--i' as string]: i }}>
                    <ResponsiveImage
                      name={item.image}
                      alt={item.alt}
                      fill
                      priority={i === 0}
                      sizes="(min-width: 1024px) 24vw, (min-width: 640px) 31vw, calc(50vw - 1.25rem)"
                      imgClassName="h-full w-full object-cover"
                    />
                    <span className="lane-sheen" aria-hidden="true" />
                  </div>
                  <figcaption
                    className="eyebrow mt-3 pl-[calc(var(--frame-h)*0.1763*0.35)] text-steel"
                  >
                    {item.label}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          </div>
        </div>
        <div className="wrap pt-6 pb-10 lg:pb-14">
          <RoadLine className="hero-road text-white" />
        </div>
      </section>

      {/* FACTS */}
      <section aria-label="Pesuhalli lyhyesti" className="bg-frost">
        <dl className="wrap grid grid-cols-2 gap-x-6 gap-y-10 py-12 lg:grid-cols-4 lg:py-14">
          {facts.map((fact) => (
            <div key={fact.text} className="flex flex-col-reverse">
              <dt className="mt-2 max-w-[14rem] text-slate">{fact.text}</dt>
              <dd className="display flex items-center gap-2 text-[clamp(2.4rem,5vw,3.6rem)] text-navy normal-case">
                {fact.value}
                {fact.star ? <Star aria-hidden="true" className="size-7 fill-booth text-booth" /> : null}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* VEHICLES */}
      <section aria-labelledby="vehicles-title" className="py-20 lg:py-28">
        <div className="wrap">
          <SectionHeading id="vehicles-title" eyebrow="Pesemme kaikenlaisen raskaan kaluston" title="Mitä tuot pesuun?">
            <p>Valitse ajoneuvo, niin näet, miten se meillä pestään ja mitä pesuun voi lisätä.</p>
          </SectionHeading>
          <div className="mt-12 lg:mt-16">
            <VehicleSelector />
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section aria-labelledby="process-title" className="bg-frost py-20 lg:py-24">
        <div className="wrap">
          <SectionHeading id="process-title" eyebrow="Näin pesu sujuu" title="Soitto, halli, puhdas auto" />
          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {steps.map((step, i) => (
              <li key={step.title} className="relative">
                <span aria-hidden="true" data-n={`0${i + 1}`} className="display block h-[4.5rem] text-[4.5rem] leading-none text-hall/30 before:content-[attr(data-n)]" />
                <h3 className="display-sm -mt-6 text-2xl text-navy">{step.title}</h3>
                <p className="mt-3 text-slate">{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4">
            <CallButton tone="navy" location="process" />
            <Link to="/palvelut" className="link-light inline-flex items-center gap-2 font-semibold">
              Kaikki palvelut ja usein kysytyt kysymykset <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* EXTRAS */}
      <section aria-labelledby="extras-title" className="bg-ink py-20 text-white lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
          <div>
            <SectionHeading id="extras-title" tone="dark" eyebrow="Pesun lisäksi" title="Kirkkaat vanteet, siisti ohjaamo, sula auto">
              <p>Samalla käynnillä hoituvat myös sisäpesut, hapotukset, vahaukset ja teippien poistot. Talvella auton voi tuoda sulamaan lämpimään halliin yön yli.</p>
            </SectionHeading>
            <div className="mt-9">
              <QuoteButton location="extras" to="/yhteystiedot?aihe=lisapalvelu#lomake">
                Kysy lisäpalveluista
              </QuoteButton>
            </div>
          </div>
          <ul className="border-t border-navy-3">
            {extras.map((extra) => (
              <li key={extra.id} className="border-b border-navy-3">
                <Link
                  to={`/palvelut#${extra.id}`}
                  className="group grid gap-1 py-6 sm:grid-cols-[minmax(0,15rem)_1fr_auto] sm:items-baseline sm:gap-8"
                  onClick={ctaClick('extras', extra.id)}
                >
                  <span className="display-sm text-xl text-white group-hover:text-hall-light">{extra.title}</span>
                  <span className="text-steel">{extra.text}</span>
                  <ArrowRight aria-hidden="true" className="hidden size-5 text-hall-light transition-transform group-hover:translate-x-1 sm:block" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CONTRACTS */}
      <section aria-labelledby="contract-title" className="py-20 lg:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div className="slant-frame relative aspect-[4/5] max-h-[34rem] bg-frost [--frame-h:24rem] sm:aspect-[5/4] lg:aspect-[4/5]" data-reveal="wipe">
            <ResponsiveImage
              name="pesuhalli-kyltti"
              alt="Clean Truck Centerin pesuhallin avoin ovi, PESU-kyltti ja perävaunu hallissa"
              fill
              sizes="(min-width: 1024px) 40vw, calc(100vw - 2.5rem)"
              imgClassName="h-full w-full object-cover"
              imgStyle={{ objectPosition: '50% 18%' }}
            />
          </div>
          <div>
            <SectionHeading id="contract-title" eyebrow="Yrityksille" title="Pesusopimus: kalusto puhtaana sovitusti">
              <p>
                Puhdas kalusto ei ole vain ulkonäköä: kamerat ja hydrauliikka toimivat kunnolla, kun lika ei pääse kertymään. Tarjoamme yrityksille
                jatkuvia pesusopimuksia raskaalle kalustolle, pakettiautoille, linja-autoille, matkailuautoille, työkoneille ja veneille.
              </p>
            </SectionHeading>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <QuoteButton tone="navy" location="contract_teaser" to="/yhteystiedot?aihe=pesusopimus#lomake">
                Kysy pesusopimusta
              </QuoteButton>
              <Link to="/pesusopimus" className="link-light inline-flex items-center gap-2 font-semibold">
                Näin pesusopimus toimii <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PEOPLE */}
      <section aria-labelledby="people-title" className="bg-frost py-20 lg:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div className="lg:order-2">
            <div className="slant-frame relative aspect-[5/4] bg-mist [--frame-h:24rem]" data-reveal="wipe">
              <ResponsiveImage
                name="imuauto-halli"
                alt="Toimistokoira Vivi istuu lumisella pihalla pestyn imuauton edessä, taustalla pesuhallin sininen ovi ja kyltti"
                fill
                sizes="(min-width: 1024px) 42vw, calc(100vw - 2.5rem)"
                imgClassName="h-full w-full object-cover"
                imgStyle={{ objectPosition: '60% 60%' }}
              />
            </div>
          </div>
          <div>
            <SectionHeading id="people-title" eyebrow="Tuttu halli Lukkotiellä" title="Tuttu pesumies, tuttu halli">
              <p>
                Clean Truck Center Oy jatkoi joulukuussa 2023 Lukkotien rekkapesulaa, joka on palvellut raskasta kalustoa jo yli 15 vuotta.
                Yrittäjinä toimivat Lauri Leskinen, joka on pessyt raskasta kalustoa tässä hallissa jo kymmenisen vuotta, ja Lauri Huttunen.
              </p>
              <p className="mt-4">Hallin edessä vastaanotossa tervehtii toimistokoira Vivi.</p>
            </SectionHeading>
            <p className="mt-8">
              <Link to="/yritys" className="link-light inline-flex items-center gap-2 font-semibold">
                Tutustu meihin <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section aria-label="Asiakkaiden arviot" className="py-20 lg:py-28">
        <div className="wrap">
          <ReviewsBlock />
        </div>
      </section>

      <ContactBand />
    </>
  )
}
