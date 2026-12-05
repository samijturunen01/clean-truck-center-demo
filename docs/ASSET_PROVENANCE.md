# Asset provenance – Clean Truck Center Oy

All photos are authentic Clean Truck Center photos, covered by the owner's authorization in
Prompt.md §8 (company logo, branding and company-related photos). Licence plates were blurred with
`npm run photos:prepare` (`photos.config.mjs`) before the photos entered `source-assets/original/`.
Raw downloads stay in the git-ignored `source-assets/facebook-raw/`. Checked 5.12.2026.

## Logo and brand

| Local file | Source | Notes |
|---|---|---|
| `source-assets/brand/logo-white-original.svg` | https://cleantruckcenter.fi/logo-white.svg | Original vector logo (white, `#ffffffeb`) |
| `source-assets/brand/favicon-original.svg` | https://cleantruckcenter.fi/favicon.svg | Original truck mark |
| `public/brand/logo-stacked-white.svg`, `-navy.svg` | from the original SVG | Same paths, fill set to white / sign navy `#21314D`; nothing redrawn |
| `public/brand/logo-horizontal-white.svg`, `-navy.svg` | from the original SVG | Truck mark left, wordmark right – the arrangement the company uses on its hall sign (Google owner photo) |
| `public/brand/mark-white.svg`, `-navy.svg` | from the original SVG | Truck mark only |
| `public/favicon.svg`, `public/og.jpg` | `npm run brand:assets` | Truck mark on sign navy; share image = logo + washed tanker photo |

## Third-party brand logo

| Local file | Source | Licence | Edits |
|---|---|---|---|
| `public/brands/karcher-white.svg`, `karcher-ink.svg` | https://commons.wikimedia.org/wiki/File:K%C3%A4rcher_Logo_2015.svg | Public domain (Wikimedia Commons) | Recoloured to one neutral colour (white / ink); style element removed; no scripts or external references. Used only to identify the brand of the wash line the company names on its own website ("tehokas Kärcher-pesulinjasto") |

## Photos

| Local file (`source-assets/original/`) | Original source | Platform | Description | Used on | Edits | Rights |
|---|---|---|---|---|---|---|
| `website/yhdistelma-pilvet.jpg` | https://cleantruckcenter.fi/slides/puhdas-yhdistelma-ajoneuvo.jpg | Company website | Washed white full-trailer combination under clouds (1600×900) | Home hero lane, heavy-vehicle page, services gallery | Plate blurred | Company photo – authorized |
| `website/sailioyhdistelma-aamu.jpg` | https://cleantruckcenter.fi/slides/pesty-sailioauto.jpg | Company website | Washed white bulk tanker combination at sunrise (1600×900) | Home hero lane, services, contracts hero, share image | Plate blurred | Company photo – authorized |
| `website/kippiyhdistelma-iltarusko.jpg` | https://cleantruckcenter.fi/slides/puhdas-sailioauto.jpg | Company website | Washed turquoise tipper combination at sunset (1600×900); no plate visible | Home hero lane, services hero, heavy-vehicle page | – | Company photo – authorized |
| `google/pesuhallin-ovi-kyltti.jpg` | Google Business Profile owner photo (CIHM0ogKEICAgIDH45qhkwE, July 2024, `bizbuilder:gmb_on_local_universal_desktop`) | Google | Hall door with the CLEAN TRUCK CENTER – PESU sign, trailer inside (992×1648) | Home contract teaser, contracts, company, machines page, vehicle selector | Plate blurred | Owner-uploaded – authorized |
| `facebook/imuauto-halli-vivi.jpg` | Facebook photo set of facebook.com/cleancartoy (photo 2 of 9) | Facebook | Black vacuum truck in front of the hall in snow, office dog Vivi (2048×1946) | Home people section, company hero, heavy-vehicle page | Plate blurred | Company photo – authorized |
| `facebook/metsakone-talvi.jpg` | Facebook post 9.2.2024 (photo 3 of 9) | Facebook | Green harvester in front of the hall, yellow office booth (2048×2003) | Home hero lane, services, machines page | – (no plate visible) | Company photo – authorized |
| `facebook/jouluauto-2025.jpg` | Facebook post 21.12.2025 (photo 1 of 9) | Facebook | Decorated Christmas truck in the hall with tree and Vivi (1445×2048) | Services gallery | Plate blurred | Company photo – authorized |
| `facebook/sahkobussi-sivu.jpg` | Facebook post 7.6.2022 (photo 4 of 9) | Facebook | Electric bus, side (960×593) | Services, bus page | Plate blurred | Company photo – authorized |
| `facebook/bussi-sisatila.jpg` | Facebook post 7.6.2022 (photo 5 of 9) | Facebook | Bus interior after cleaning (640×1280) | Services gallery, bus page | – | Company photo – authorized |
| `facebook/sahkobussi-keula.jpg` | Facebook post 7.6.2022 (photo 6 of 9) | Facebook | Electric bus, front (948×960) | Vehicle selector, bus page hero | Plate blurred | Company photo – authorized |

Not used: Facebook photos 7–8 ("Vuoden yritys 2019" award of Clean Cart Oy – belongs to the
predecessor company) and photo 9 (Volvo roadshow truck – context and date unknown). No stock photos,
no AI images, no Street View imagery, no review photos.

Customer liveries (Valio, Lantmännen, DB Schenker, Joen Loka, the Christmas truck's livery) appear on
the customers' own vehicles photographed by the company. Captions describe the vehicle type only and
never imply a partnership or reference.
