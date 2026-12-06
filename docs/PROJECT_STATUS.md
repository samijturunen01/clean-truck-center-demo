# PROJECT STATUS – Clean Truck Center

_Keep this file current at every milestone (Master Prompt §20). A new session must be able to
continue from this file alone._

| | |
|---|---|
| Target company | Clean Truck Center Oy (Y-tunnus 3395989-1), Lukkotie 9, 80100 Joensuu |
| Original website | https://cleantruckcenter.fi/ (single page; never linked from the new site) |
| Package | apollo |
| Languages | fi |
| Mode | demo |
| Repository | https://github.com/samijturunen01/clean-truck-center-demo |
| Live demo | https://samijturunen01.github.io/clean-truck-center-demo/ |
| Starter | Hades Design Technical Starter v2.4.0 (`package.json → hadesStarter`), initialised 2026-12-05 |

## Project-specific requirements and user instructions

- Prompt: `C:\VERKKOSIVUT\Prompt.md`, Apollo package, no module. No extra instructions.

## Conversion strategy

Primary goal: a **call to agree a wash time** (the company books by phone). Secondary: quote form
with vehicle/topic preselection, wash-contract inquiry, WhatsApp, directions. Segments: hauliers and
drivers, transport/bus/food-transport companies (contracts), machine owners, van and motorhome
owners. Details: `docs/CONVERSION_STRATEGY.md`, measurement: `docs/CONVERSION_MEASUREMENT.md`.

## Brand kit

- **Logo**: original vector `logo-white.svg` from the old site (white `#ffffffeb` → `#FFFFFF`),
  designed for a dark background. Wordmark: heavy, wide, italic geometric sans, upper case; stems
  lean **10°** (measured on the "L": dx 9.283 / dy 52.5).
- **Brand in the wild** (measured with `npm run brand:colors`):
  - Hall sign panel `#21314D` (Google owner photo `ctc-gbp-001.jpg`, region 230,160,540,120; daylight
    white of the sign measured `#B5C8DC`)
  - Hall doors `#3D6CA1` in sun (`ctc-fb-003.jpg` region 1810,1180,200,380), `#23477A` in shade
  - Office booth yellow `#F5C20D` (`ctc-fb-003.jpg` region 1330,1200,200,180)
  - Sign = horizontal lockup: truck mark left, wordmark right; white panel with navy "PESU" below.
  - Old site used `#0f0f12` + violet `#444dd3` (web only – not adopted).
- **Tokens** (`src/styles/index.css`): white (logo); navy `#21314d` (sign); navy-2 `#2a3c5c`,
  navy-3 `#34496d`, ink `#0e1626`, frost `#eef2f7`, mist `#d6dfea`, slate `#4a5a73` (derived from
  the sign navy); steel `#b5c8dc` (sign white in daylight); hall `#3d6ca1`, hall-deep `#23477a`
  (doors), hall-light `#9cbde3` (derived, links on navy); booth `#f5c20d` (focus ring, diamond,
  stars, open-now marker).
- **Fonts**: Poppins 700–900 italic (display) – closest open match to the wordmark's heavy italic
  geometric capitals (compared with Montserrat and Archivo); Inter Variable (body) for long Finnish
  words and small text.
- **Motifs**: (1) the logo's ground line under the truck – dot · bar · dot · diamond (`RoadLine`),
  used under headings, in the hero, footer and 404; (2) the wordmark's 10° slant – parallelogram
  photo frames (`.slant-frame`), slanted button plates, skewed nav underline.
- **Voice**: "me"-form, relaxed and practical, addresses the customer with *sinä* ("Soita siis
  rohkeasti ja varaa sinulle sopivin pesuaika!", "Kysy rohkeasti", "Tervetuloa!"), *te* for
  companies ("suunnitellaan teille sopiva pesusopimus"). Kept phrases: "Raskaan kaluston
  pesupalvelut Joensuussa", "Pesemme vahvalla ammattitaidolla kaikenlaiset raskaan kaluston
  ajoneuvot", "tuttu pesumies".

## Creative direction – "Pesulinja"

- Concept: the wash line – vehicles roll through a warm hall on the logo's ground line; navy of the
  sign, white of the logo, blue doors, the yellow booth as a small signal colour.
- Hero composition:
  - Inventory: 3 website photos 1600×900 (washed combinations – finished work), 1 Google owner photo
    992×1648 (hall sign), 6 Facebook phone photos 640–2048 px (vacuum truck + Vivi, harvester,
    Christmas truck, buses, bus interior). None ≥ 2400 px wide.
  - Strongest material: the **variety** of washed heavy vehicles – no single showpiece.
  - Candidates: A) oversized headline first + a band of four slanted photo panels (combination,
    tanker, tipper, forest machine) on the ground line; B) text over a full-bleed combination photo;
    C) text left, tanker photo right.
  - Chosen A. B lost: 1600 px is soft full-bleed on large/retina screens and shows one customer's
    livery as the whole brand. C lost: one photo hides the variety, which is the main proof.
  - Revised 2026-12-05 (customer feedback): the first build put the photo band below the fold
    (6 % visible at 1366×768, none on phones) and auto-hyphenation split "KALUS-TON". Now: H1 max
    5rem and capped by viewport height (2 lines on desktop), shorter lead, band height follows the
    viewport on desktop, hours/rating aside moves below the band on phones, `hyphens: manual` on
    headings. Measured: band fully in the first screen from 1280×720 and 360×740 up.
- Signature moment "Läpiajo" (CSS on `html.intro`, ≈1.4 s, once): the panels roll in from the left
  (clip-path), a slanted light sweeps through each panel, the ground line draws and its yellow
  diamond pops. H1, copy, CTAs and nav never move. `endIntro()` after 1.5 s; reduced motion = final
  state.
- Custom interaction: "Mitä tuot pesuun?" vehicle selector (accessible tabs) → method, add-ons,
  call, quote with vehicle preselected. Mouse hover previews a vehicle without selecting it
  (2026-12-06, customer request). Live "auki nyt" status from the verified hours: Finnish time,
  re-evaluated on every full minute and on tab return, unit-tested; shown in the home hero and
  under the contact page heading.
- Contact page (2026-12-06, customer request): the quote form section comes directly after the
  page heading, before the contact cards, hours, map and FAQ.

## Current phase

Phase 13–14 – deployment and handover.

## Completed

- Research (website, PRH, Google profile incl. all 11 reviews, Facebook posts/photos, Karjalan Heili).
- Brand kit, logo SVG variants (stacked, horizontal = sign lockup, mark), favicon, share image.
- Pages: Etusivu, Palvelut (+ jump menu, add-on anchors, pricing principles, gallery, FAQ), three
  service pages, Pesusopimukset, Yritys, Yhteystiedot (channels, hours, click-to-load map, form),
  Tietosuojaseloste, 404 "Väärä kaista".
- Quote form (topic, vehicle, conditional fleet field, phone required) + `apps-script/Site.js` mirror.
- Kärcher logo (Wikimedia Commons, public domain) in one neutral colour on the company page.
- Docs: CONTENT_SOURCES, ASSET_PROVENANCE, IMAGE_REPLACEMENT_LIST, CONVERSION_STRATEGY,
  CONVERSION_MEASUREMENT, REDESIGN_IMPROVEMENTS (+ PDF, visually inspected 5.12.2026).
- Site tests `tests/site/clean-truck-center.spec.ts`; starter example interface removed.

## Remaining

- Customer confirmations (see CONTENT_SOURCES.md "Conflicts and details to confirm").
- Production phase only: domain, Apps Script, Turnstile widget, analytics decision, privacy notice
  retention + approval, refresh reviews/rating.

## Design decisions

- Light/dark rhythm: navy hero and closing band (sign), frost and white content sections, ink for
  the add-on list and footer.
- Reviews: Mikko and Arttu J. quoted; Jari Leskinen's review left out (owner's surname).
- Christmas-truck photo captioned neutrally; customer liveries never presented as partners.
- Contact page kept eager (not lazy) because many links target `#lomake`.
- No prices anywhere (none published); pricing principles only.

## Known issues

- None open. Photos are 1600 px at most (sharp enough in the framed compositions used).

## Asset permissions

All photos and the logo are the company's own (website, Google owner photo, Facebook page) – covered
by the owner's authorization (Prompt §8). Plates blurred. Kärcher logo public domain. No stock.

## Testing status (5.12.2026)

- `npm run lint`, `typecheck`: clean. `npm test`: 21 files, 141 passed, 1 skipped.
- `npm run check`: 18 HTML files, 0 errors, 0 warnings. `check:secrets`: clean.
- `npx playwright test`: 131 passed, 1 skipped (desktop, mobile, production preview; axe on every
  route, overflow at 360/390/768/1024/1440, cursor, routing, forms, SEO, site tests).
- `npm run review:shots`: all pages at 1440 and 390 inspected; brand check and intro frames inspected.
- Live (5.12.2026): GitHub Actions deploy run 47526135219 succeeded (CI suite 131 passed in the
  workflow). All routes return 200, unknown URLs 404, `noindex` and "Konseptidemo" present.
  `LIVE_URL=https://samijturunen01.github.io npx playwright test --project=desktop --project=mobile`:
  all passed after fixing a test that assumed a localhost origin.

## Deployment status

Deployed 5.12.2026 to https://samijturunen01.github.io/clean-truck-center-demo/ via the starter's
workflow (Pages source GitHub Actions, `DEPLOY_ENABLED=true` on this repository only).

## Next recommended action

Present the demo and the PDF report to the customer; collect the confirmations listed in
CONTENT_SOURCES.md.
