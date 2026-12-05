/**
 * Image pipeline configuration (npm run images → scripts/process-images.mjs).
 *
 * Every photo is an authentic Clean Truck Center photo (company website, Google Business Profile
 * owner photo, company Facebook page) with licence plates blurred (photos.config.mjs).
 * Sources: docs/ASSET_PROVENANCE.md. crop = [left, top, width, height] in source pixels.
 */
const S = 'source-assets/original'

export default {
  outDir: 'public/images',
  manifest: 'src/data/images.generated.json',
  /** Authentic phone photos: a little higher quality than the default keeps detail. */
  quality: 82,
  images: {
    // Home hero: the "wash line" band – four vehicle types, cropped to the slanted panels (1.2 : 1)
    'lane-yhdistelma': { file: `${S}/website/yhdistelma-pilvet.jpg`, widths: [360, 540, 720, 960], crop: [100, 100, 960, 800] },
    'lane-sailio': { file: `${S}/website/sailioyhdistelma-aamu.jpg`, widths: [360, 540, 720, 960], crop: [560, 100, 960, 800] },
    'lane-kippi': { file: `${S}/website/kippiyhdistelma-iltarusko.jpg`, widths: [360, 540, 720, 960], crop: [640, 100, 960, 800] },
    'lane-metsakone': { file: `${S}/facebook/metsakone-talvi.jpg`, widths: [360, 540, 720, 960], crop: [0, 180, 2048, 1707] },

    // Full photos (service pages, galleries)
    'yhdistelma-pilvet': { file: `${S}/website/yhdistelma-pilvet.jpg`, widths: [480, 720, 960, 1280, 1600] },
    'sailioyhdistelma-aamu': { file: `${S}/website/sailioyhdistelma-aamu.jpg`, widths: [480, 720, 960, 1280, 1600] },
    'kippiyhdistelma-iltarusko': { file: `${S}/website/kippiyhdistelma-iltarusko.jpg`, widths: [480, 720, 960, 1280, 1600] },
    'metsakone-talvi': { file: `${S}/facebook/metsakone-talvi.jpg`, widths: [480, 720, 960, 1280, 1600] },
    'imuauto-halli': { file: `${S}/facebook/imuauto-halli-vivi.jpg`, widths: [480, 720, 960, 1280, 1600] },
    'pesuhalli-kyltti': { file: `${S}/google/pesuhallin-ovi-kyltti.jpg`, widths: [360, 540, 720, 992] },
    'jouluauto-2025': { file: `${S}/facebook/jouluauto-2025.jpg`, widths: [400, 600, 900, 1200] },
    'sahkobussi-sivu': { file: `${S}/facebook/sahkobussi-sivu.jpg`, widths: [480, 720, 960], quality: 86 },
    'sahkobussi-keula': { file: `${S}/facebook/sahkobussi-keula.jpg`, widths: [480, 720, 948], quality: 86 },
    'bussi-sisatila': { file: `${S}/facebook/bussi-sisatila.jpg`, widths: [320, 480, 640], quality: 86 },
  },
}
