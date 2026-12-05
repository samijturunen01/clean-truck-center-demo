/**
 * PROJECT FORM REGISTRY – Clean Truck Center has one form: the quote / wash-time request on the
 * contact page. apps-script/Site.js mirrors it (apps-script/site-sync.test.ts).
 *
 * Phone is the company's main channel (calls book wash times), so the phone number is required
 * and e-mail is optional. The vehicle and the topic qualify the lead; the fleet field appears only
 * for wash-contract inquiries.
 */
import type { FormSpec } from './core/forms/types'

export const vehicleOptions = [
  { value: 'rekka', label: 'Rekka tai yhdistelmä' },
  { value: 'sailioauto', label: 'Säiliöauto' },
  { value: 'tyomaa-auto', label: 'Jäte-, sora- tai puutavara-auto' },
  { value: 'linja-auto', label: 'Linja-auto' },
  { value: 'pakettiauto', label: 'Pakettiauto tai matkailuauto' },
  { value: 'tyokone', label: 'Työkone tai metsäkone' },
  { value: 'vene', label: 'Vene tai traileri' },
  { value: 'useita', label: 'Useita ajoneuvoja' },
] as const

export const topicOptions = [
  { value: 'kertapesu', label: 'Kertapesu' },
  { value: 'pesusopimus', label: 'Pesusopimus yritykselle' },
  { value: 'lisapalvelu', label: 'Lisäpalvelu (hapotus, vahaus, teipinpoisto, sisätilat)' },
  { value: 'halli', label: 'Lämmin halli yön yli' },
] as const

export const inquiryForm: FormSpec = {
  id: 'contact',
  fields: [
    { name: 'topic', label: 'Mitä asia koskee?', type: 'radio', required: true, options: topicOptions },
    { name: 'vehicle', label: 'Mitä pestään?', type: 'select', required: true, options: vehicleOptions },
    {
      name: 'fleet',
      label: 'Kaluston määrä ja toivottu pesuväli',
      type: 'text',
      maxLength: 200,
      showWhen: (v) => v.topic === 'pesusopimus',
    },
    { name: 'name', label: 'Nimi', type: 'text', required: true, minLength: 2, maxLength: 80, autoComplete: 'name' },
    { name: 'company', label: 'Yritys', type: 'text', maxLength: 100, autoComplete: 'organization' },
    { name: 'phone', label: 'Puhelinnumero', type: 'tel', required: true, maxLength: 30, autoComplete: 'tel' },
    { name: 'email', label: 'Sähköposti', type: 'email', maxLength: 120, autoComplete: 'email' },
    { name: 'when', label: 'Toivottu ajankohta', type: 'text', maxLength: 100 },
    { name: 'message', label: 'Lisätiedot', type: 'textarea', maxLength: 2000 },
  ],
}

export const forms: Record<string, FormSpec> = {
  contact: inquiryForm,
}

/** Plain names of the collected data for the privacy notice (the labels are questions). */
export const privacyFieldNames = [
  'asian aihe',
  'pestävä ajoneuvo',
  'kaluston määrä ja pesuväli (pesusopimuksissa)',
  'nimi',
  'yritys',
  'puhelinnumero',
  'sähköposti',
  'toivottu ajankohta',
  'lisätiedot',
]
