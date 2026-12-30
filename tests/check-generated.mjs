import { readFile, access } from 'node:fs/promises'
import assert from 'node:assert/strict'

const base = new URL('../dist/client/', import.meta.url)

// 1. Verify search engine & AI discovery files exist in dist/client
for (const staticFile of ['robots.txt', 'sitemap.xml', 'llms.txt', 'llms-full.txt']) {
  const content = await readFile(new URL(staticFile, base), 'utf8')
  assert.ok(content.trim().length > 50, `${staticFile} exists and is non-empty`)
}

const robots = await readFile(new URL('robots.txt', base), 'utf8')
assert.ok(robots.includes('Sitemap:'), 'robots.txt declares Sitemap')
assert.ok(robots.includes('OAI-SearchBot') && robots.includes('PerplexityBot'), 'robots.txt allows AI search crawlers')

const sitemap = await readFile(new URL('sitemap.xml', base), 'utf8')
assert.ok(sitemap.includes('/de/') && sitemap.includes('hreflang="de"'), 'sitemap.xml contains localized hreflang entries')

// 2. Verify prerendered EN & DE HTML pages
for (const [file, lang, heading, regionSnippet, gmpSnippet] of [
  ['index.html', 'en', 'Connecting markets.', 'India, Bangladesh and Pakistan', 'WHO-GMP'],
  ['de/index.html', 'de', 'Märkte verbinden.', 'Indien, Bangladesch und Pakistan', 'WHO-GMP'],
  ['fa/index.html', 'fa', 'پیوند بازارها.', 'هند، بنگلادش و پاکستان', 'WHO-GMP']
]) {
  const html = await readFile(new URL(file, base), 'utf8')
  assert.match(html, new RegExp(`<html[^>]+lang="${lang}"`))
  assert.ok(html.includes(heading), `${file}: localized heading is prerendered`)
  assert.ok(html.includes('hreflang="de"') && html.includes('hreflang="en"'), `${file}: English and German language alternates exist`)
  assert.match(html, /href="tel:\+491779250414"/, `${file}: telephone link present`)
  assert.ok(html.includes('pharma-partnership.png'), `${file}: partnership image rendered`)
  assert.match(html, /_nuxt\//, `${file}: Nuxt production assets present`)

  // SEO meta & Open Graph checks
  assert.ok(html.includes('name="keywords"'), `${file}: meta keywords present`)
  assert.ok(html.includes('property="og:title"') && html.includes('property="og:image"'), `${file}: Open Graph tags present`)
  assert.ok(html.includes('name="twitter:card"'), `${file}: Twitter card tags present`)
  assert.ok(html.includes('application/ld+json'), `${file}: JSON-LD structured data present`)
  assert.ok(!html.includes('"FAQPage"') && !html.includes('id="faq"') && !html.includes('href="#faq"'), `${file}: FAQ section, links and schema removed`)
  assert.ok(html.includes('"@type":"OfferCatalog"') || html.includes('"@type": "OfferCatalog"'), `${file}: OfferCatalog schema present`)

  // Crawlable content checks (previously hidden in inactive tabs or JS-only modal)
  assert.ok(html.includes(regionSnippet), `${file}: all region descriptions are crawlable in SSR HTML`)
  assert.ok(html.includes(gmpSnippet), `${file}: GMP service content is crawlable in SSR HTML`)
  assert.ok(html.includes('CTD') && html.includes('ACTD'), `${file}: regulatory dossier keywords crawlable`)

  assert.ok(html.includes('hreflang="fa"'), `${file}: Persian alternate exists`)
  for (const region of ['europe', 'usa', 'central', 'south', 'middle']) {
    assert.ok(html.includes(`id="region-panel-${region}"`), `${file}: ${region} reach panel is prerendered`)
  }
  if (lang === 'fa') {
    assert.match(html, /<html[^>]+dir="rtl"/, 'Persian page uses RTL')
    for (const label of ['افغانستان', 'اروپا', 'آمریکا', 'آسیای مرکزی', 'آسیای جنوبی', 'خاورمیانه', 'ارسال درخواست']) assert.ok(html.includes(label), `Persian translation: ${label}`)
  }

  // Verify every referenced local asset exists
  for (const match of html.matchAll(/(?:src|href)="(\/(?:assets|_nuxt)\/[^"?#]+)"/g)) {
    await access(new URL('.' + match[1], base))
  }
  console.log(`${file}: localized SSR, SEO/AI schemas, crawlable content, contact and assets passed`)
}
console.log('robots.txt, sitemap.xml, llms.txt, llms-full.txt verified')
