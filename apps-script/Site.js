/**
 * Site-specific settings for the contact form backend (Code.js) – Clean Truck Center.
 * Nothing secret here: TURNSTILE_SECRET and TO_EMAIL live only in the Apps Script project's
 * Script properties.
 *
 * Mirrors the quote / wash-time request form (src/forms.ts → forms.contact). The unit test
 * apps-script/site-sync.test.ts fails if these fields drift from the frontend form.
 */
var SITE = {
  /** Frontend form this backend serves (src/forms.ts). */
  formId: 'contact',
  name: 'Clean Truck Center',
  senderName: 'Clean Truck Center – verkkosivujen lomake',
  subjectPrefix: 'Uusi tarjouspyyntö verkkosivuilta',
  /** Turnstile action. Must match site.config.ts → forms.captchaAction. */
  captchaAction: 'contact',
  /**
   * Hostnames a Turnstile token may come from (subdomains included). Keep the list identical to
   * the Turnstile widget's domains (`npm run turnstile -- show`): the customer's production
   * domain and, while testing, the GitHub Pages host. An empty list would accept any hostname:
   * never deploy that.
   */
  allowedHostnames: ['localhost'],
  /** Accent colour of the long-text blocks in the notification email (sign navy). */
  accentColor: '#21314D',
  /**
   * Form fields in email order – the same keys and limits as the frontend form.
   * type: 'email' | 'phone' | 'long' (multi-line) | omitted (one line)
   * options: { value: 'Label', ... } limits the value to a fixed list.
   */
  fields: [
    {
      key: 'topic',
      label: 'Aihe',
      required: true,
      max: 200,
      options: {
        kertapesu: 'Kertapesu',
        pesusopimus: 'Pesusopimus yritykselle',
        lisapalvelu: 'Lisäpalvelu (hapotus, vahaus, teipinpoisto, sisätilat)',
        halli: 'Lämmin halli yön yli',
      },
    },
    {
      key: 'vehicle',
      label: 'Pestävä ajoneuvo',
      required: true,
      max: 200,
      options: {
        rekka: 'Rekka tai yhdistelmä',
        sailioauto: 'Säiliöauto',
        'tyomaa-auto': 'Jäte-, sora- tai puutavara-auto',
        'linja-auto': 'Linja-auto',
        pakettiauto: 'Pakettiauto tai matkailuauto',
        tyokone: 'Työkone tai metsäkone',
        vene: 'Vene tai traileri',
        useita: 'Useita ajoneuvoja',
      },
    },
    { key: 'fleet', label: 'Kaluston määrä ja pesuväli', max: 200 },
    { key: 'name', label: 'Nimi', required: true, min: 2, max: 80 },
    { key: 'company', label: 'Yritys', max: 100 },
    { key: 'phone', label: 'Puhelinnumero', required: true, max: 30, type: 'phone' },
    { key: 'email', label: 'Sähköposti', max: 120, type: 'email' },
    { key: 'when', label: 'Toivottu ajankohta', max: 100 },
    { key: 'message', label: 'Lisätiedot', max: 2000, type: 'long' },
  ],
}
