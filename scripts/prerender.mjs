// Writes every page as finished HTML: readable without JavaScript, Vercel selects the language by hostname.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { render, meta, company, missing, pages, path, origins, canonical, domains } from '../.ssr/entry-server.js'

const dist = fileURLToPath(new URL('../dist', import.meta.url))
const template = await readFile(dist + '/index.html', 'utf8')
// A root index.html takes precedence over Vercel's host-specific rewrites.
if (domains) await rm(dist + '/index.html')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const langs = Object.keys(origins)
const csp = "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'self'; form-action 'none'"

function html(route) {
  const { title, description } = meta(route)
  const head = [
    `<meta http-equiv="Content-Security-Policy" content="${csp}">`,
    '<meta name="referrer" content="strict-origin-when-cross-origin">',
    `<meta name="description" content="${esc(description)}">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(description)}">`,
    '<meta property="og:type" content="website">',
  ]
  if (route.page === 'notfound') head.push('<meta name="robots" content="noindex">')
  if (route.page === 'home')
    head.push('<link rel="preload" as="image" type="image/avif" imagesrcset="/img/athens-768.avif 768w, /img/athens-1536.avif 1536w" imagesizes="(max-width: 760px) 150vw, 100vw" fetchpriority="high">')
  if (route.page !== 'notfound') {
    const { lang, page } = route
    const url = canonical(lang, page)
    const site = origins[lang]
    const image = site + '/img/og.jpg'
    const orgId = origins.en + '/#organization'
    const graph = [
      { '@type': 'WebSite', '@id': site + '/#website', url: site + '/', name: company.tradeName, inLanguage: lang, publisher: { '@id': orgId } },
      { '@type': page === 'legal' ? 'AboutPage' : 'WebPage', url, name: title, description, inLanguage: lang, isPartOf: { '@id': site + '/#website' } },
    ]
    if (page === 'home' || page === 'legal') graph.push({
      '@type': 'Organization', '@id': orgId, name: company.tradeName, legalName: company.legalName[lang],
      url: origins.en + '/', telephone: company.phone.href.slice(4), email: company.email || undefined,
      address: { '@type': 'PostalAddress', streetAddress: lang === 'el' ? 'Λεωφόρος Βενιζέλου 64' : '64 Venizelou Avenue',
        addressLocality: lang === 'el' ? 'Αθήνα' : 'Athens', postalCode: '171 22', addressCountry: 'GR' }
    })
    const schema = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c')
    head.push(
      `<link rel="canonical" href="${url}">`,
      ...langs.map(l => `<link rel="alternate" hreflang="${l}" href="${canonical(l, page)}">`),
      `<link rel="alternate" hreflang="x-default" href="${canonical('en', page)}">`,
      '<meta name="robots" content="max-image-preview:large">',
      `<meta property="og:url" content="${url}">`,
      `<meta property="og:locale" content="${lang === 'el' ? 'el_GR' : 'en_GB'}">`,
      `<meta property="og:site_name" content="${company.tradeName}">`,
      `<meta property="og:image" content="${image}">`,
      '<meta name="twitter:card" content="summary_large_image">',
      `<script type="application/ld+json">${schema}</script>`,
    )
  }
  return template
    .replace('<html lang="en">', `<html lang="${route.lang}">`)
    .replace(/<title>.*<\/title>/, () => `<title>${esc(title)}</title>`)
    .replace('<!--head-->', () => head.join('\n'))
    .replace('<!--app-->', () => render(route))
}

for (const lang of langs) {
  const base = domains ? dist + '/_pages/' + lang : dist + path(lang, 'home')
  await mkdir(base, { recursive: true })
  for (const page of pages) {
    const dir = domains ? base : dist + path(lang, page)
    await mkdir(dir, { recursive: true })
    await writeFile(dir + '/' + (domains ? page : 'index') + '.html', html({ lang, page }))
  }
  const urls = pages.map(page => `<url><loc>${canonical(lang, page)}</loc></url>`)
  await writeFile(base + '/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`)
  await writeFile(base + '/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${origins[lang]}/sitemap.xml\n`)
}
await writeFile(dist + '/404.html', html({ lang: 'en', page: 'notfound' }))
await rm(fileURLToPath(new URL('../.ssr', import.meta.url)), { recursive: true })
console.log(`Prerendered ${pages.length * 2 + 1} pages.`)
if (missing().length) console.warn('\nWARNING: not ready to publish, missing in src/company.js:\n' + missing().map((m) => '  - ' + m).join('\n'))
