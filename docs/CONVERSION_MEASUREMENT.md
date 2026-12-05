# Conversion measurement plan – Clean Truck Center Oy

Nothing is tracked in the demo: no analytics, pixels or cookies. The events below are already wired
through the starter's `track()` (a no-op until production analytics is selected, configured and
consented to). No personal data is sent with any event.

## Primary conversion metric

`phone_click` – taps on the phone number (header, hero, selector, service pages, closing band,
mobile call bar, contact card, footer). A tap is a **micro-conversion**: the real conversion is a
booked wash, which happens on the phone and can only be counted by the company (e.g. "how did you
find us?" for a few weeks after launch).

## Events

| Event | Where | Parameters | Meaning |
|---|---|---|---|
| `phone_click` | every phone link | `location` | Intent to call (micro-conversion) |
| `cta_click` | quote buttons, WhatsApp, Messenger, add-on rows | `location`, `label` | Intent to make contact |
| `email_click` | e-mail links | `location` | Intent to e-mail |
| `form_start` | quote form, first change | `form` | Started a request |
| `form_validation_error` | quote form | `form`, `fields` (count) | Friction in the form |
| `form_submit_success` | quote form (production only) | `form` | Qualified inquiry delivered |
| `service_interest` | vehicle selector tab | `service`, `location` | Which vehicle groups interest visitors |
| `directions_click` | directions / Google Maps links | `location`, `label` | Intent to visit |
| `map_load` | click-to-load map | – | Location research |
| `page_view` | every page | – | Traffic per page |

Distinguish: micro-conversions (clicks, form starts) → qualified inquiries (delivered forms, calls) →
booked washes and signed contracts (company's own records) → revenue.

## Secondary engagement metrics

Service-page views per vehicle group, selector use per vehicle, contract-page views → contract form
submissions, mobile vs desktop share of `phone_click`.

## Baseline

No baseline exists: the old site has no analytics. **No lab speed baseline was measured for the
demo** (speed follows the starter's built-in rules; no speed test was run).

## Implementation requirements (production)

1. Customer decision on analytics (GA4 or a privacy-friendly alternative) and the consent banner text.
2. `site.config.ts → integrations.analytics.selected = true` (Zeus add-on) or a separate agreement,
   `ANALYTICS_ID` as a repository variable, consent UI designed in the site's style.
3. Update the privacy notice (the starter generates the analytics section automatically).
4. Ask callers for a few weeks how they found the company to connect calls to the website.

## Future optimisation opportunities

Hero headline variants, CTA wording ("Soita ja varaa aika" vs. number only), the order of the
vehicle selector, the form length (optional fields), and whether a contract-page CTA in the header
increases B2B inquiries.
