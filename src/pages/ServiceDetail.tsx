/**
 * Service pages: raskas kalusto, linja-autot ja pakettiautot, työkoneet ja veneet.
 * One template, company-specific content per page (sources: docs/CONTENT_SOURCES.md).
 */
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Check } from 'lucide-react'
import { ResponsiveImage, type ImageName } from '../core/media/ResponsiveImage'
import { CallButton, QuoteButton, SectionHeading } from '../components/brand'
import { ContactBand, FaqList, PageHero, ReviewsBlock } from '../components/blocks'
import type { Faq } from '../data/content'
import { busFaq, heavyFaq, machinesFaq } from '../routes'

interface Block {
  title: string
  text: ReactNode
}

interface DetailProps {
  eyebrow: string
  title: string
  lead: string
  heroImage: ImageName
  heroAlt: string
  heroPosition?: string
  formVehicle: string
  listTitle: string
  list: readonly string[]
  listNote?: ReactNode
  methodTitle: string
  blocks: readonly Block[]
  photos: ReadonlyArray<{ image: ImageName; alt: string; caption: string; position?: string }>
  faq: readonly Faq[]
  related: ReadonlyArray<{ to: string; label: string }>
  closing: string
}

function Breadcrumb({ current }: { current: string }) {
  return (
    <nav aria-label="Murupolku" className="bg-navy text-sm text-steel">
      <ol className="wrap flex flex-wrap items-center gap-2 pt-6">
        <li>
          <Link to="/" className="hover:text-white hover:underline">
            Etusivu
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <Link to="/palvelut" className="hover:text-white hover:underline">
            Palvelut
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="text-white">
          {current}
        </li>
      </ol>
    </nav>
  )
}

function DetailPage(p: DetailProps) {
  const quote = `/yhteystiedot?ajoneuvo=${p.formVehicle}#lomake`
  return (
    <>
      <Breadcrumb current={p.eyebrow} />
      <PageHero eyebrow={p.eyebrow} title={p.title} lead={<p>{p.lead}</p>} image={p.heroImage} imageAlt={p.heroAlt} imagePosition={p.heroPosition}>
        <CallButton location={`service_${p.formVehicle}_hero`} />
        <QuoteButton location={`service_${p.formVehicle}_hero`} to={quote} />
      </PageHero>

      <section aria-labelledby="list-title" className="py-20 lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
          <div>
            <SectionHeading id="list-title" eyebrow="Mitä pesemme" title={p.listTitle} />
            <ul className="mt-10 grid gap-3">
              {p.list.map((item) => (
                <li key={item} className="flex gap-3 border-b border-mist pb-3 text-lg">
                  <Check aria-hidden="true" className="mt-1 size-5 flex-none text-hall" strokeWidth={3} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            {p.listNote ? <div className="mt-6 text-slate">{p.listNote}</div> : null}
          </div>
          <div>
            <h2 className="display-sm text-[clamp(1.6rem,3vw,2.3rem)] text-navy">{p.methodTitle}</h2>
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              {p.blocks.map((block) => (
                <div key={block.title} className="border-t-2 border-navy pt-5">
                  <h3 className="display-sm text-xl text-navy">{block.title}</h3>
                  <div className="mt-3 text-slate">{block.text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {p.photos.length ? (
        <section aria-label="Kuvia meillä pestystä kalustosta" className="bg-frost py-16 lg:py-20">
          <ul className={`wrap grid gap-6 ${p.photos.length > 2 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
            {p.photos.map((photo) => (
              <li key={photo.image}>
                <figure>
                  <div className="relative aspect-[4/3] overflow-hidden bg-mist" data-reveal="wipe">
                    <ResponsiveImage
                      name={photo.image}
                      alt={photo.alt}
                      fill
                      sizes={p.photos.length > 2 ? '(min-width: 768px) 30vw, calc(100vw - 2.5rem)' : '(min-width: 768px) 45vw, calc(100vw - 2.5rem)'}
                      imgClassName="h-full w-full object-cover"
                      imgStyle={{ objectPosition: photo.position ?? 'center' }}
                    />
                  </div>
                  <figcaption className="mt-3 text-sm text-slate">{photo.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section aria-label="Asiakkaiden arviot" className="py-20 lg:py-24">
        <div className="wrap">
          <ReviewsBlock />
        </div>
      </section>

      <section aria-labelledby="detail-faq-title" className="bg-frost py-20 lg:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <SectionHeading id="detail-faq-title" eyebrow="Usein kysyttyä" title="Kysymyksiä ja vastauksia" />
            <div className="mt-10">
              <p className="eyebrow text-hall-deep">Katso myös</p>
              <ul className="mt-3 grid gap-2">
                {p.related.map((r) => (
                  <li key={r.to}>
                    <Link to={r.to} className="link-light inline-flex items-center gap-2 font-semibold">
                      {r.label} <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <FaqList items={p.faq} />
        </div>
      </section>

      <ContactBand title={p.closing} />
    </>
  )
}

export function HeavyPage() {
  return (
    <DetailPage
      eyebrow="Raskas kalusto"
      title="Rekkojen ja raskaan kaluston pesu"
      lead="Kuorma-autot, yhdistelmät, säiliöautot sekä jäte-, sora- ja puutavara-autot pestään meillä lämpimässä, läpiajettavassa hallissa. Yhdistelmän ulkopesu onnistuu yleensä noin tunnissa."
      heroImage="yhdistelma-pilvet"
      heroAlt="Pesty valkoinen täysperävaunuyhdistelmä pilvisen taivaan alla"
      heroPosition="25% 60%"
      formVehicle="rekka"
      listTitle="Raskas kalusto ulkoa ja sisältä"
      list={[
        'Kuorma-autot ja yhdistelmäajoneuvot',
        'Säiliöautot ja säiliöautoyhdistelmät',
        'Jäteautot',
        'Sora-autot ja maansiirtoautot',
        'Puutavara-autot',
        'Lavettiautot',
        'Konttien ja perävaunujen sisäpesut',
        'Säiliöiden sisäpesut',
      ]}
      listNote={
        <p>
          Elintarvikeautojen kuormatiloja pestään säännöllisesti ja tarvittaessa desinfioidaan. Säännöllisiin pesuihin sovitaan{' '}
          <Link to="/pesusopimus" className="link-light font-semibold">
            pesusopimus
          </Link>
          .
        </p>
      }
      methodTitle="Näin raskas kalusto pestään"
      blocks={[
        {
          title: 'Lämmin, läpiajettava halli',
          text: 'Pesut hoituvat sujuvasti vuodenajasta riippumatta. Jos autossa on jäätä, se sulatetaan ensin – sulattelu voi viedä toisen tunnin.',
        },
        {
          title: 'Harja ja käsityö',
          text: 'Harjakone on apuna, mutta pesu on usein käsityötä: harja ei ulotu joka paikkaan, eikä sitä voi käyttää rasvaisille pinnoille. Säiliöautot ja puutavarayhdistelmät pestään käsin.',
        },
        {
          title: 'Rungot ja vanteet',
          text: 'Isoin työ on usein vanteissa ja rungossa. Alumiinivanteiden ja säiliöiden kirkkautta voi ylläpitää säännöllisellä hapotuksella.',
        },
        {
          title: 'Kamerat ja hydrauliikka',
          text: 'Raskaan kaluston on oltava puhdas, jotta esimerkiksi kamerat ja hydrauliikkajärjestelmät toimivat kunnolla.',
        },
        {
          title: 'Pesuaineet',
          text: 'Käytämme aina uusimpia ympäristöystävällisiä pesuaineita, jotka ovat turvallisia ajoneuvoille sekä ympäristölle.',
        },
        {
          title: 'Kesto',
          text: 'Ulkopesu kestää yleensä noin tunnin. Pitkään pesemättä olleen puutavara-auton pesuun voi mennä kolmesta neljään tuntia.',
        },
      ]}
      photos={[
        { image: 'sailioyhdistelma-aamu', alt: 'Pesty valkoinen säiliöyhdistelmä aamuauringossa', caption: 'Säiliöyhdistelmä pesun jälkeen', position: '65% 60%' },
        { image: 'kippiyhdistelma-iltarusko', alt: 'Pesty turkoosi kippiyhdistelmä sivulta kuvattuna auringonlaskussa', caption: 'Kippiyhdistelmä pesun jälkeen', position: '75% 60%' },
        {
          image: 'imuauto-halli',
          alt: 'Pesty musta imuauto pesuhallin edessä lumisella pihalla, edessä toimistokoira Vivi',
          caption: 'Imuauto pesuhallin edessä – Vivi valvoo',
          position: '50% 50%',
        },
      ]}
      faq={heavyFaq}
      related={[
        { to: '/pesusopimus', label: 'Pesusopimus yrityksen kalustolle' },
        { to: '/palvelut#hapotus', label: 'Säiliöiden ja vanteiden hapotus' },
        { to: '/palvelut/linja-autot-ja-pakettiautot', label: 'Linja-autot ja pakettiautot' },
      ]}
      closing="Tuo rekka pesuun – soita ja sovitaan aika"
    />
  )
}

export function BusPage() {
  return (
    <DetailPage
      eyebrow="Linja-autot ja pakettiautot"
      title="Linja-autojen, pakettiautojen ja matkailuautojen pesu"
      lead="Linja-autot, kaikenkokoiset pakettiautot ja matkailuautot pestään samassa lämpimässä hallissa kuin raskas kalusto – myös isot pakettiautot, jotka eivät mahdu henkilöautojen pesukoneisiin."
      heroImage="sahkobussi-keula"
      heroAlt="Violetti sähköbussi pestynä pesuhallin pihalla"
      heroPosition="50% 45%"
      formVehicle="linja-auto"
      listTitle="Bussit, paketit ja matkailuautot"
      list={['Linja-autojen ulkopesut', 'Linja-autojen sisätilojen siivoukset', 'Kaikenkokoiset pakettiautot', 'Matkailuautot', 'Ohjaamoiden ja sisätilojen siivoukset', 'Teippien poistot']}
      listNote={<p>Hallissa on pesty ja siivottu myös uusia sähköbusseja ennen niiden ajoon lähtöä.</p>}
      methodTitle="Mitä pesussa huomioidaan"
      blocks={[
        {
          title: 'Iso pakettiauto mahtuu',
          text: 'Moni nykyinen pakettiauto on liian iso henkilöautojen pesukoneisiin. Meillä pakettiautot pestään raskaalle kalustolle tehdyssä hallissa.',
        },
        {
          title: 'Sisätilat siistiksi',
          text: 'Hoidamme myös sisätilojen, kuten ohjaamoiden ja linja-autojen matkustamojen, siivoukset.',
        },
        {
          title: 'Teipit pois jäljettä',
          text: 'Kun auton teipit vaihtuvat, poistamme vanhat hellävaraisesti jälkiä jättämättä.',
        },
        {
          title: 'Vahaus ja pinnoitus',
          text: 'Nestemäiset vahaukset ja pinnoitteet helpottavat auton puhtaana pitoa pesujen välillä.',
        },
      ]}
      photos={[
        { image: 'bussi-sisatila', alt: 'Siivottu linja-auton sisätila: istuinrivit ja käytävä', caption: 'Linja-auton sisätilat siivottuina', position: '50% 45%' },
        { image: 'sahkobussi-sivu', alt: 'Pesty sähköbussi sivulta kuvattuna pesuhallin edessä', caption: 'Uusi sähköbussi pesun jälkeen' },
      ]}
      faq={busFaq}
      related={[
        { to: '/pesusopimus', label: 'Pesusopimus yrityksen kalustolle' },
        { to: '/palvelut#teipinpoisto', label: 'Teippien poistot' },
        { to: '/palvelut/raskas-kalusto', label: 'Raskaan kaluston pesut' },
      ]}
      closing="Bussi tai paketti pesuun – soita ja sovitaan aika"
    />
  )
}

export function MachinesPage() {
  return (
    <DetailPage
      eyebrow="Työkoneet ja veneet"
      title="Työkoneiden, metsäkoneiden ja veneiden pesu"
      lead="Rekkojen lisäksi pesemme kaikenkokoiset työkoneet – kaivinkoneista metsäkoneisiin – sekä veneet ja trailerit. Lämmin halli palvelee myös talvella."
      heroImage="metsakone-talvi"
      heroAlt="Vihreä metsäkone pesuhallin edessä talvisella pihalla"
      heroPosition="35% 55%"
      formVehicle="tyokone"
      listTitle="Koneet, veneet ja trailerit"
      list={['Työkoneet', 'Kaivinkoneet', 'Metsäkoneet', 'Veneet', 'Trailerit']}
      listNote={
        <p>
          Talviaikaan voit tuoda koneen tai ajoneuvon sulamaan{' '}
          <Link to="/palvelut#halli-yon-yli" className="link-light font-semibold">
            lämpimään halliin yön yli
          </Link>
          .
        </p>
      }
      methodTitle="Lämmin halli, käsityö ja aikaa liasta riippuen"
      blocks={[
        {
          title: 'Kaikenkokoiset koneet',
          text: 'Pitkä, läpiajettava halli on tehty raskaalle kalustolle, joten isotkin työkoneet mahtuvat pesuun.',
        },
        {
          title: 'Käsin sinne, minne harja ei ylety',
          text: 'Koneissa on paljon kohtia, joihin harja ei ulotu. Ne pestään käsin.',
        },
        {
          title: 'Sulatus ennen pesua',
          text: 'Lumi ja jää sulavat lämpimässä hallissa. Jäisen kaluston sulatus voi viedä noin tunnin.',
        },
        {
          title: 'Veneet ja trailerit',
          text: 'Veneet ja trailerit pestään samassa hallissa kuin muukin kalusto. Kysy sopiva aika puhelimitse.',
        },
      ]}
      photos={[
        {
          image: 'lane-metsakone',
          alt: 'Vihreä metsäkone pesuhallin edessä, taustalla hallin siniset ovet ja keltainen toimistokoppi',
          caption: 'Metsäkone pesuhallin edessä',
        },
        {
          image: 'pesuhalli-kyltti',
          alt: 'Clean Truck Centerin pesuhallin avoin ovi ja PESU-kyltti',
          caption: 'Pesuhallin ovi Lukkotiellä',
          position: '50% 14%',
        },
      ]}
      faq={machinesFaq}
      related={[
        { to: '/palvelut/raskas-kalusto', label: 'Raskaan kaluston pesut' },
        { to: '/pesusopimus', label: 'Pesusopimus yrityksen kalustolle' },
        { to: '/yhteystiedot', label: 'Yhteystiedot ja aukioloajat' },
      ]}
      closing="Työkone pesuun – soita ja sovitaan aika"
    />
  )
}
