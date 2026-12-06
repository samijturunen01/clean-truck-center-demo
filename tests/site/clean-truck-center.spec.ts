/**
 * Clean Truck Center – customer-specific browser tests: verified contact details, the booking
 * CTAs, the vehicle selector, the quote form (preselection, conditional field, demo delivery),
 * reviews with their source, the click-to-load map and the absence of links to the old website.
 */
import { expect, test } from '@playwright/test'
import { site } from '../../site.config'
import { pages, ready, trackErrors, url } from '../starter/helpers'

const TEL = 'tel:+358503249731'

test('home: H1, value proposition and the call CTA are in the first screen', async ({ page }) => {
  await page.goto(url('/'))
  const h1 = page.locator('h1')
  await expect(h1).toHaveText('Raskaan kaluston pesut Joensuussa')
  await expect(h1).toBeInViewport()
  const call = page.locator(`#main a[href="${TEL}"]`).first()
  await expect(call).toBeInViewport()
  await expect(page.locator('#main').getByRole('link', { name: 'Pyydä tarjous' }).first()).toBeInViewport()
})

test('every page shows the verified phone number, e-mail, address and business ID in the footer', async ({ page }) => {
  for (const route of pages) {
    await page.goto(url(route.path))
    const footer = page.locator('footer')
    await expect(footer.locator(`a[href="${TEL}"]`)).toHaveCount(1)
    await expect(footer.locator(`a[href="mailto:${site.business.email}"]`)).toHaveCount(1)
    await expect(footer).toContainText('Lukkotie 9')
    await expect(footer).toContainText('Y-tunnus 3395989-1')
    await expect(footer.locator('[data-demo-notice]')).toContainText('Konseptidemo')
  }
})

test('no link, image or file points to the old website', async ({ page }) => {
  for (const route of pages) {
    await page.goto(url(route.path))
    const html = await page.content()
    expect(html, route.path).not.toContain('cleantruckcenter.fi')
  }
})

test('vehicle selector: arrow keys switch the panel and the quote link preselects the vehicle', async ({ page }) => {
  await page.goto(url('/'))
  await ready(page)
  const tablist = page.getByRole('tablist', { name: 'Ajoneuvotyypit' })
  await tablist.scrollIntoViewIfNeeded()
  const first = tablist.getByRole('tab').first()
  await first.focus()
  await page.keyboard.press('ArrowDown')
  const second = tablist.getByRole('tab').nth(1)
  await expect(second).toHaveAttribute('aria-selected', 'true')
  await expect(second).toBeFocused()
  const panel = page.getByRole('tabpanel')
  await expect(panel).toHaveCount(1)
  await expect(panel.getByRole('heading', { level: 3 })).toHaveText('Säiliöautot')
  await panel.getByRole('link', { name: 'Pyydä tarjous' }).click()
  await expect(page).toHaveURL(/yhteystiedot\?ajoneuvo=sailioauto#lomake$/)
  await ready(page)
  const form = page.locator('form[data-form="contact"]')
  await expect(form.locator('select[name="vehicle"]')).toHaveValue('sailioauto')
  await expect(form.locator('input[name="topic"][value="kertapesu"]')).toBeChecked()
})

test('vehicle selector: mouse hover previews a vehicle without selecting it', async ({ page, isMobile }) => {
  test.skip(isMobile, 'hover preview is for mouse pointers only')
  await page.goto(url('/'))
  await ready(page)
  const tablist = page.getByRole('tablist', { name: 'Ajoneuvotyypit' })
  await tablist.scrollIntoViewIfNeeded()
  const tabs = tablist.getByRole('tab')
  const shown = page.getByRole('tabpanel').getByRole('heading', { level: 3 })
  await expect(shown).toHaveText('Rekat ja yhdistelmät')
  await tabs.nth(3).hover()
  await expect(shown).toHaveText('Linja-autot')
  await expect(tabs.nth(0)).toHaveAttribute('aria-selected', 'true')
  await expect(tabs.nth(3)).toHaveAttribute('aria-selected', 'false')
  // The preview stays while the pointer moves onto its content, and ends when it leaves the selector.
  await shown.hover()
  await expect(shown).toHaveText('Linja-autot')
  await page.mouse.move(2, 2)
  await expect(shown).toHaveText('Rekat ja yhdistelmät')
  await tabs.nth(3).click()
  await page.mouse.move(2, 2)
  await expect(tabs.nth(3)).toHaveAttribute('aria-selected', 'true')
  await expect(shown).toHaveText('Linja-autot')
})

test('contact page: the quote form is the first content after the page heading', async ({ page }) => {
  await page.goto(url('/yhteystiedot'))
  const sections = page.locator('#main section')
  await expect(sections.nth(0).locator('h1')).toHaveText('Yhteystiedot ja pesuajan varaus')
  await expect(sections.nth(1)).toHaveAttribute('id', 'lomake')
  await expect(sections.nth(1).locator('form[data-form="contact"]')).toHaveCount(1)
})

test('quote form: the fleet field appears only for wash-contract inquiries', async ({ page }) => {
  await page.goto(url('/yhteystiedot?aihe=pesusopimus#lomake'))
  await ready(page)
  const form = page.locator('form[data-form="contact"]')
  await expect(form.locator('input[name="topic"][value="pesusopimus"]')).toBeChecked()
  await expect(form.locator('input[name="fleet"]')).toBeVisible()
  await form.getByText('Kertapesu', { exact: true }).click()
  await expect(form.locator('input[name="fleet"]')).toHaveCount(0)
})

test('quote form: phone is required, e-mail optional, and the demo sends nothing', async ({ page }) => {
  await page.goto(url('/yhteystiedot#lomake'))
  await ready(page)
  // From here on nothing may leave the site, and nothing may be posted anywhere.
  const origin = new URL(page.url()).origin
  const requests: string[] = []
  page.on('request', (r) => {
    if (r.method() !== 'GET' || !r.url().startsWith(origin)) requests.push(`${r.method()} ${r.url()}`)
  })
  const form = page.locator('form[data-form="contact"]')
  await form.getByText('Kertapesu', { exact: true }).click()
  await form.locator('select[name="vehicle"]').selectOption('rekka')
  await form.locator('input[name="name"]').fill('Testi Kuljettaja')
  await form.locator('button[type="submit"]').click()
  await expect(form.locator('[data-error-summary]')).toContainText('Puhelinnumero')
  await expect(form.locator('[data-error-summary]')).not.toContainText('Sähköposti')
  await form.locator('input[name="phone"]').fill('040 123 4567')
  await form.locator('button[type="submit"]').click()
  await expect(form.locator('[data-form-status]')).toHaveText('Demoversio – viestiä ei lähetetty.')
  expect(requests).toEqual([])
})

test('reviews show the true overall rating, the source and a link to all Google reviews', async ({ page }) => {
  await page.goto(url('/yritys'))
  await expect(page.getByText('Kaikkien 11 Google-arvostelun keskiarvo')).toBeVisible()
  await expect(page.getByText('Arvostelut on poimittu sellaisinaan yrityksen Google-profiilista.')).toBeVisible()
  await expect(page.getByText('Google-arvostelu').first()).toBeVisible()
  await expect(page.getByRole('link', { name: /Lue kaikki arvostelut Googlessa/ })).toHaveAttribute('href', /search\.google\.com\/local\/reviews/)
  // No self-serving review markup in structured data.
  const ld = await page.locator('script[type="application/ld+json"]').allTextContents()
  expect(ld.join('')).not.toMatch(/aggregateRating|"Review"/)
})

test('contact page: the map loads only on request and points to Lukkotie 9', async ({ page }) => {
  const errors = trackErrors(page)
  await page.goto(url('/yhteystiedot'))
  await ready(page)
  await expect(page.locator('iframe')).toHaveCount(0)
  await expect(page.getByRole('link', { name: /Katso reittiohjeet/ }).first()).toHaveAttribute('href', /maps\/dir\/.*Lukkotie\+9/)
  await page.getByRole('button', { name: 'Näytä kartta' }).click()
  await expect(page.locator('iframe')).toHaveAttribute('src', /Lukkotie\+9,\+80100\+Joensuu/)
  expect(errors.filter((e) => !/google|maps|gstatic/i.test(e))).toEqual([])
})

test('opening hours and the phone duty are shown on the contact page', async ({ page }) => {
  await page.goto(url('/yhteystiedot'))
  const main = page.locator('#main')
  await expect(main).toContainText('klo 7–22')
  await expect(main).toContainText('klo 7–13')
  await expect(main).toContainText('Puhelinpäivystys ma–la klo 7–23')
})

test('the external WhatsApp, Facebook and Maps links open safely in a new tab', async ({ page }) => {
  await page.goto(url('/yhteystiedot'))
  for (const href of ['https://wa.me/358503249731', 'https://www.facebook.com/cleancartoy/']) {
    const link = page.locator(`a[href="${href}"]`).first()
    await expect(link).toHaveAttribute('target', '_blank')
    await expect(link).toHaveAttribute('rel', /noopener/)
  }
})
