/**
 * Photos to prepare (npm run photos:prepare): copies the chosen raw photos from the git-ignored
 * source-assets/facebook-raw/ to source-assets/original/ with descriptive names, blurring licence
 * plates first (Prompt.md §2 and §8). Sources of every photo: docs/ASSET_PROVENANCE.md.
 *
 * Regions are [x0, y0, x1, y1] in the source photo's pixels (read with npm run photos:grid).
 */
export default {
  from: 'source-assets/facebook-raw',
  to: 'source-assets/original',
  photos: [
    // The company's existing website (slides) – 1600 × 900
    { from: 'ctc-web-puhdas-yhdistelma-ajoneuvo.jpg', to: 'website/yhdistelma-pilvet.jpg', blur: [[228, 612, 292, 644]] },
    { from: 'ctc-web-pesty-sailioauto.jpg', to: 'website/sailioyhdistelma-aamu.jpg', blur: [[1404, 674, 1450, 716]] },
    { from: 'ctc-web-puhdas-sailioauto.jpg', to: 'website/kippiyhdistelma-iltarusko.jpg' },
    // Google Business Profile – photo added by the owner (July 2024)
    { from: 'ctc-gbp-001.jpg', to: 'google/pesuhallin-ovi-kyltti.jpg', blur: [[432, 1286, 556, 1336]] },
    // The company's Facebook page
    { from: 'ctc-fb-001.jpg', to: 'facebook/jouluauto-2025.jpg', blur: [[530, 955, 620, 1035]] },
    { from: 'ctc-fb-002.jpg', to: 'facebook/imuauto-halli-vivi.jpg', blur: [[416, 1120, 540, 1192]] },
    { from: 'ctc-fb-003.jpg', to: 'facebook/metsakone-talvi.jpg' },
    { from: 'ctc-fb-004.jpg', to: 'facebook/sahkobussi-sivu.jpg', blur: [[118, 470, 176, 514]] },
    { from: 'ctc-fb-005.jpg', to: 'facebook/bussi-sisatila.jpg' },
    { from: 'ctc-fb-006.jpg', to: 'facebook/sahkobussi-keula.jpg', blur: [[668, 802, 804, 876]] },
  ],
}
