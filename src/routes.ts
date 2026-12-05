/**
 * PROJECT ROUTE REGISTRY – Clean Truck Center (Apollo). Pure data: Playwright and Node load it too.
 * Information architecture: docs/CONVERSION_STRATEGY.md.
 */
import { site } from '../site.config'
import { defineRoutes, type RouteDef } from './core/routing/routes'
import { faqJsonLd, serviceJsonLd } from './core/seo/jsonld'
import {
  faqBooking,
  faqBrush,
  faqContract,
  faqDuration,
  faqInterior,
  faqOvernight,
  faqPrice,
  faqReach,
  faqVan,
} from './data/content'

const area = site.business.areaServed

export const servicesFaq = [faqBooking, faqDuration, faqPrice, faqBrush, faqInterior, faqOvernight]
export const heavyFaq = [faqDuration, faqBrush, faqInterior, faqOvernight]
export const busFaq = [faqVan, faqBooking, faqContract]
export const machinesFaq = [faqOvernight, faqDuration, faqPrice]
export const contractFaq = [faqContract, faqPrice, faqReach]
export const contactFaq = [faqBooking, faqReach, faqPrice]

const routeList: RouteDef[] = [
  {
    id: 'home',
    path: '/',
    title: 'Raskaan kaluston pesut Joensuussa',
    description:
      'Rekat, yhdistelmät, säiliöautot, linja-autot, pakettiautot ja työkoneet puhtaiksi lämpimässä, läpiajettavassa pesuhallissa Joensuun Lukkotiellä.',
    nav: { label: 'Etusivu', order: 0 },
  },
  {
    id: 'services',
    path: '/palvelut',
    title: 'Pesupalvelut raskaalle kalustolle',
    description:
      'Ulko- ja sisäpesut raskaalle kalustolle, hapotus, vahaukset, teippien poistot, ohjaamosiivoukset ja lämmin halli yön yli Joensuussa.',
    nav: { label: 'Palvelut', order: 10 },
    sections: [
      { id: 'ajoneuvot', label: 'Ajoneuvot' },
      { id: 'lisapalvelut', label: 'Lisäpalvelut' },
      { id: 'sisapesut', label: 'Sisäpesut' },
      { id: 'hapotus', label: 'Hapotus' },
      { id: 'vahaus', label: 'Vahaukset' },
      { id: 'teipinpoisto', label: 'Teippien poistot' },
      { id: 'sisasiivous', label: 'Sisätilat' },
      { id: 'halli-yon-yli', label: 'Halli yön yli' },
      { id: 'hinnat', label: 'Hinnat' },
      { id: 'kysymykset', label: 'Usein kysyttyä' },
    ],
    jsonLd: ({ url, siteUrl }) => [
      serviceJsonLd({
        name: 'Raskaan kaluston pesupalvelut',
        description: 'Raskaan kaluston ulko- ja sisäpesut sekä hapotukset, vahaukset, teippien poistot ja sisätilasiivoukset Joensuussa.',
        url,
        siteUrl,
        areaServed: area,
      }),
      faqJsonLd(servicesFaq),
    ],
  },
  {
    id: 'service-heavy',
    path: '/palvelut/raskas-kalusto',
    title: 'Rekkojen, säiliöautojen ja yhdistelmien pesu',
    breadcrumbLabel: 'Raskas kalusto',
    description:
      'Rekkojen, yhdistelmien, säiliöautojen sekä jäte-, sora- ja puutavara-autojen pesut Joensuussa. Myös konttien, perävaunujen ja säiliöiden sisäpesut.',
    jsonLd: ({ url, siteUrl }) => [
      serviceJsonLd({
        name: 'Rekkojen ja raskaan kaluston pesu',
        description: 'Kuorma-autojen, yhdistelmien, säiliöautojen, jäte-, sora- ja puutavara-autojen ulko- ja sisäpesut lämpimässä, läpiajettavassa hallissa.',
        url,
        siteUrl,
        areaServed: area,
      }),
      faqJsonLd(heavyFaq),
    ],
  },
  {
    id: 'service-bus',
    path: '/palvelut/linja-autot-ja-pakettiautot',
    title: 'Linja-autojen, pakettiautojen ja matkailuautojen pesu',
    breadcrumbLabel: 'Linja-autot ja pakettiautot',
    description:
      'Linja-autojen pesut ja sisätilojen siivoukset sekä kaikenkokoisten pakettiautojen ja matkailuautojen pesut lämpimässä hallissa Joensuussa.',
    jsonLd: ({ url, siteUrl }) => [
      serviceJsonLd({
        name: 'Linja-autojen ja pakettiautojen pesu',
        description: 'Linja-autojen ulkopesut ja sisätilojen siivoukset sekä kaikenkokoisten pakettiautojen ja matkailuautojen pesut.',
        url,
        siteUrl,
        areaServed: area,
      }),
      faqJsonLd(busFaq),
    ],
  },
  {
    id: 'service-machines',
    path: '/palvelut/tyokoneet-ja-veneet',
    title: 'Työkoneiden, metsäkoneiden ja veneiden pesu',
    breadcrumbLabel: 'Työkoneet ja veneet',
    description:
      'Kaivinkoneiden, metsäkoneiden ja muiden työkoneiden sekä veneiden ja trailereiden pesut lämpimässä pesuhallissa Joensuun Lukkotiellä.',
    jsonLd: ({ url, siteUrl }) => [
      serviceJsonLd({
        name: 'Työkoneiden ja veneiden pesu',
        description: 'Kaivinkoneiden, metsäkoneiden ja muiden työkoneiden sekä veneiden ja trailereiden pesut.',
        url,
        siteUrl,
        areaServed: area,
      }),
      faqJsonLd(machinesFaq),
    ],
  },
  {
    id: 'contracts',
    path: '/pesusopimus',
    title: 'Pesusopimus yrityksen kalustolle',
    description:
      'Jatkuva pesusopimus yrityksen raskaalle kalustolle, pakettiautoille, linja-autoille ja työkoneille Joensuussa. Kerro kalustostanne ja pyydä tarjous.',
    nav: { label: 'Pesusopimukset', order: 20 },
    jsonLd: ({ url, siteUrl }) => [
      serviceJsonLd({
        name: 'Pesusopimukset yrityksille',
        description: 'Jatkuvat pesusopimukset yritysten raskaalle kalustolle, pakettiautoille, linja-autoille, matkailuautoille, työkoneille ja veneille.',
        url,
        siteUrl,
        areaServed: area,
      }),
      faqJsonLd(contractFaq),
    ],
  },
  {
    id: 'company',
    path: '/yritys',
    title: 'Yritys – pesuhalli Lukkotiellä',
    description:
      'Clean Truck Center Oy jatkaa Lukkotien tuttua rekkapesulaa. Tutustu yrittäjiin, lämpimään läpiajettavaan halliin ja asiakkaidemme arvioihin.',
    nav: { label: 'Yritys', order: 30 },
  },
  {
    id: 'contact',
    path: '/yhteystiedot',
    title: 'Yhteystiedot ja pesuajan varaus',
    description:
      'Varaa pesuaika soittamalla 050 324 9731 tai pyydä tarjous lomakkeella. Pesuhalli Lukkotie 9, Joensuu – auki ma–pe 7–22 ja la 7–13.',
    nav: { label: 'Yhteystiedot', order: 40 },
    sections: [{ id: 'lomake', label: 'Tarjouspyyntö' }],
    jsonLd: () => [faqJsonLd(contactFaq)],
  },
  {
    id: 'privacy',
    path: '/tietosuojaseloste',
    translationKey: 'privacy',
    title: 'Tietosuojaseloste',
    description: 'Miten Clean Truck Centerin verkkosivusto käsittelee henkilötietoja: rekisterinpitäjä, käsiteltävät tiedot, palveluntarjoajat ja oikeutesi.',
  },
  {
    id: 'notFound',
    path: '/404',
    kind: 'notFound',
    title: 'Sivua ei löytynyt',
    description: 'Hakemaasi sivua ei löytynyt. Palaa etusivulle, katso palvelut tai soita meille.',
  },
]

export const routes = defineRoutes(routeList, site)
