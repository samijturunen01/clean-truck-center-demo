/**
 * Verified Clean Truck Center content in one place (sources: docs/CONTENT_SOURCES.md).
 * Pure data – no React, no build constants – so tests can import it too.
 */
import type { ImageName } from '../core/media/ResponsiveImage'

export const PLACE_ID = 'ChIJKbH-l5mHm0YRdmGHHk4qt4U'

export const links = {
  whatsapp: 'https://wa.me/358503249731',
  facebook: 'https://www.facebook.com/cleancartoy/',
  messenger: 'https://m.me/cleancartoy',
  maps: `https://www.google.com/maps/search/?api=1&query=Clean+Truck+Center+Oy%2C+Lukkotie+9%2C+80100+Joensuu&query_place_id=${PLACE_ID}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=Clean+Truck+Center+Oy%2C+Lukkotie+9%2C+80100+Joensuu&destination_place_id=${PLACE_ID}`,
  reviews: `https://search.google.com/local/reviews?placeid=${PLACE_ID}`,
  mapEmbed: 'https://www.google.com/maps?q=Clean+Truck+Center+Oy,+Lukkotie+9,+80100+Joensuu&z=15&output=embed',
  heiliArticle: 'https://www.heili.fi/paikalliset/7937265',
} as const

/** Opening hours (Google Business Profile and the company website, checked 5.12.2026). */
export const hours = [
  { days: 'Ma–pe', dayLong: 'Maanantaista perjantaihin', time: '7–22' },
  { days: 'La', dayLong: 'Lauantaina', time: '7–13' },
  { days: 'Su', dayLong: 'Sunnuntaina', time: 'suljettu' },
] as const

/** Weekday (0 = Sunday) → [opens, closes] in full hours, Europe/Helsinki. */
export const schedule: Record<number, readonly [number, number] | null> = {
  0: null,
  1: [7, 22],
  2: [7, 22],
  3: [7, 22],
  4: [7, 22],
  5: [7, 22],
  6: [7, 13],
}

/** Owner-written description of the Google Business Profile. */
export const phoneDuty = 'Puhelinpäivystys ma–la klo 7–23'

export const rating = { value: '5,0', count: 11, checked: '5.12.2026' } as const

/** Quoted word for word from the Google Business Profile (original Finnish). */
export const reviews = [
  {
    text: 'Autosta tuli erittäin puhdas ja asiakaspalvelu loistavaa, mukavia jätkiä!',
    author: 'Mikko',
    date: 'heinäkuu 2025',
    stars: 5,
  },
  {
    text: 'Hyvä paikka. Hyvä pesu.',
    author: 'Arttu J.',
    date: 'lokakuu 2024',
    stars: 5,
  },
] as const

export type VehicleId = 'yhdistelmat' | 'sailioautot' | 'tyomaa' | 'linja-autot' | 'pakettiautot' | 'tyokoneet' | 'veneet'

export interface Vehicle {
  id: VehicleId
  label: string
  short: string
  lead: string
  points: readonly string[]
  image: ImageName
  imageAlt: string
  /** Service page that covers the vehicle in detail. */
  page: string
}

/** "Mitä tuot pesuun?" – vehicle types from the company website and Facebook. */
export const vehicles: readonly Vehicle[] = [
  {
    id: 'yhdistelmat',
    label: 'Rekat ja yhdistelmät',
    short: 'Rekat',
    lead: 'Kuorma-autot ja yhdistelmäajoneuvot pestään lämpimässä, läpiajettavassa hallissa vuodenajasta riippumatta.',
    points: [
      'Ulkopesu runkoja ja vanteita myöten',
      'Konttien ja perävaunujen sisäpesut',
      'Yhdistelmän ulkopesu onnistuu yleensä noin tunnissa',
    ],
    image: 'lane-yhdistelma',
    imageAlt: 'Pesty valkoinen täysperävaunuyhdistelmä pihalla pilvisen taivaan alla',
    page: '/palvelut/raskas-kalusto',
  },
  {
    id: 'sailioautot',
    label: 'Säiliöautot',
    short: 'Säiliöautot',
    lead: 'Säiliöautot ja säiliöautoyhdistelmät pestään käsin, sillä harjakone ei sovi niiden pesuun.',
    points: ['Säiliöiden sisäpesut', 'Säiliöiden ja vanteiden hapotus', 'Käsipesu kohtiin, joihin harja ei ulotu'],
    image: 'lane-sailio',
    imageAlt: 'Pesty valkoinen säiliöyhdistelmä aamuauringossa',
    page: '/palvelut/raskas-kalusto',
  },
  {
    id: 'tyomaa',
    label: 'Jäte-, sora- ja puutavara-autot',
    short: 'Työmaa-autot',
    lead: 'Jäteautot, sora- ja maansiirtoautot, puutavara-autot ja lavettiautot. Kovallekin lialle varataan aikaa.',
    points: [
      'Puutavarayhdistelmät pestään käsin',
      'Pitkään pesemättä olleen auton pesu voi viedä kolmesta neljään tuntia',
      'Jäisen auton sulatus lämpimässä hallissa',
    ],
    image: 'lane-kippi',
    imageAlt: 'Pesty turkoosi kippiyhdistelmä sivulta kuvattuna auringonlaskussa',
    page: '/palvelut/raskas-kalusto',
  },
  {
    id: 'linja-autot',
    label: 'Linja-autot',
    short: 'Linja-autot',
    lead: 'Linja-autojen ulkopesut ja sisätilojen siivoukset. Hallissa on pesty ja siivottu myös uusia sähköbusseja ennen ajoon lähtöä.',
    points: ['Ulkopesu', 'Sisätilojen siivous', 'Säännöllinen pesu pesusopimuksella'],
    image: 'sahkobussi-keula',
    imageAlt: 'Violetti sähköbussi pestynä pesuhallin pihalla',
    page: '/palvelut/linja-autot-ja-pakettiautot',
  },
  {
    id: 'pakettiautot',
    label: 'Pakettiautot ja matkailuautot',
    short: 'Pakettiautot',
    lead: 'Kaikenkokoiset pakettiautot – myös ne, jotka ovat liian isoja henkilöautojen pesukoneisiin. Lisäksi matkailuautot.',
    points: ['Ulkopesu kaikenkokoisille pakettiautoille', 'Matkailuautojen pesut', 'Sisätilojen siivous'],
    image: 'pesuhalli-kyltti',
    imageAlt: 'Clean Truck Centerin pesuhallin avoin ovi ja PESU-kyltti',
    page: '/palvelut/linja-autot-ja-pakettiautot',
  },
  {
    id: 'tyokoneet',
    label: 'Työkoneet ja metsäkoneet',
    short: 'Työkoneet',
    lead: 'Rekkojen lisäksi pesemme kaikenkokoiset työkoneet: kaivinkoneet, metsäkoneet ja muut työmaiden koneet.',
    points: ['Kaivinkoneet', 'Metsäkoneet', 'Muut työkoneet'],
    image: 'lane-metsakone',
    imageAlt: 'Vihreä metsäkone pesuhallin edessä talvisella pihalla',
    page: '/palvelut/tyokoneet-ja-veneet',
  },
  {
    id: 'veneet',
    label: 'Veneet ja trailerit',
    short: 'Veneet',
    lead: 'Veneet ja trailerit pestään samassa lämpimässä hallissa kuin raskas kalusto.',
    points: ['Veneiden pesut', 'Trailereiden pesut', 'Talvella halli myös yön yli'],
    image: 'pesuhalli-kyltti',
    imageAlt: 'Clean Truck Centerin pesuhallin avoin ovi ja PESU-kyltti',
    page: '/palvelut/tyokoneet-ja-veneet',
  },
]

export interface ExtraService {
  id: string
  title: string
  text: string
}

/** Additional services (company website; cargo-space washing: Karjalan Heili 2024). */
export const extras: readonly ExtraService[] = [
  {
    id: 'sisapesut',
    title: 'Kuormatilojen ja säiliöiden sisäpesut',
    text: 'Konttien ja perävaunujen sisäpesut sekä säiliöiden sisäpesut. Elintarvikeautojen kuormatiloja pestään säännöllisesti ja tarvittaessa desinfioidaan.',
  },
  {
    id: 'hapotus',
    title: 'Säiliöiden ja vanteiden hapotus',
    text: 'Säännöllinen hapotus auttaa säilyttämään alumiinipintojen alkuperäisen kirkkauden.',
  },
  {
    id: 'vahaus',
    title: 'Vahaukset ja pinnoitukset',
    text: 'Nestemäiset vahaukset ja pinnoitteet, jotka helpottavat ajoneuvosi puhtaana pitoa.',
  },
  {
    id: 'teipinpoisto',
    title: 'Teippien poistot',
    text: 'Hellävaraiset teipinpoistot jälkiä jättämättä esimerkiksi ohjaamoista ja konteista.',
  },
  {
    id: 'sisasiivous',
    title: 'Ohjaamot ja sisätilat',
    text: 'Hoidamme myös sisätilojen, kuten ohjaamotilojen, siivoukset.',
  },
  {
    id: 'halli-yon-yli',
    title: 'Lämmin halli yön yli',
    text: 'Talviaikaan voit tuoda ajoneuvosi sulamaan lämpimään halliimme yön yli.',
  },
]

export interface Faq {
  question: string
  answer: string
}

export const faqBooking: Faq = {
  question: 'Pitääkö pesuaika varata etukäteen?',
  answer:
    'Soita ja sovitaan sinulle sopiva pesuaika, niin halli on vapaana, kun tulet. Voit myös laittaa viestiä WhatsAppissa tai sähköpostilla. Aukioloaikojen ulkopuolisista pesuista voit kysyä puhelimitse.',
}

export const faqDuration: Faq = {
  question: 'Kauanko pesu kestää?',
  answer:
    'Ajoneuvoyhdistelmän ulkopesu onnistuu yleensä noin tunnissa. Jos autossa on jäätä, sulatteluun voi mennä toinen tunti. Pitkään pesemättä olleen auton, esimerkiksi puutavara-auton, pesu voi viedä kolmesta neljään tuntia. Tarkka aika selviää, kun auto on hallissa.',
}

export const faqPrice: Faq = {
  question: 'Mitä pesu maksaa?',
  answer:
    'Hinta riippuu ajoneuvosta, sen koosta ja likaisuudesta sekä valituista lisäpalveluista. Kysy hintaa puhelimitse tai pyydä tarjous lomakkeella. Yrityksille teemme myös jatkuvia pesusopimuksia.',
}

export const faqBrush: Faq = {
  question: 'Pestäänkö säiliöautot ja puutavara-autot harjakoneella?',
  answer:
    'Ei. Säiliöautoja ja puutavarayhdistelmiä ei voi pestä harjakoneella, joten ne pestään käsin. Käsin pestään myös kohdat, joihin harja ei ulotu, ja pinnat, joilla on esimerkiksi rasvaa.',
}

export const faqOvernight: Faq = {
  question: 'Voinko jättää auton halliin yöksi?',
  answer: 'Talviaikaan voit tuoda ajoneuvosi sulamaan lämpimään halliimme yön yli. Sovi ajankohdasta puhelimitse.',
}

export const faqInterior: Faq = {
  question: 'Pestäänkö myös kuormatilat sisältä?',
  answer:
    'Kyllä. Pesemme konttien ja perävaunujen sekä säiliöiden sisäpuolet. Elintarvikeautojen kuormatiloja pestään säännöllisesti ja tarvittaessa desinfioidaan.',
}

export const faqVan: Faq = {
  question: 'Mahtuuko iso pakettiauto halliin?',
  answer:
    'Kyllä. Pesemme kaikenkokoiset pakettiautot – myös ne, jotka ovat liian isoja henkilöautojen pesukoneisiin. Halli on tehty raskaalle kalustolle.',
}

export const faqReach: Faq = {
  question: 'Milloin teidät tavoittaa?',
  answer:
    'Pesuhalli on auki maanantaista perjantaihin klo 7–22 ja lauantaisin klo 7–13. Puhelinpäivystys palvelee maanantaista lauantaihin klo 7–23. Pyhäpäivien poikkeusaukioloista kerromme Facebook-sivullamme.',
}

export const faqContract: Faq = {
  question: 'Voiko yritys sopia säännöllisistä pesuista?',
  answer:
    'Kyllä. Tarjoamme yrityksille jatkuvia pesusopimuksia raskaalle kalustolle, pakettiautoille, linja-autoille, matkailuautoille, työkoneille ja veneille. Kerro kalustostanne, niin suunnitellaan teille sopiva pesusopimus.',
}
