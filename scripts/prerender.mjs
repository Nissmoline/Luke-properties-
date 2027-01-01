// Writes every page as finished HTML: readable without JavaScript, no server rewrites needed.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { render, meta, company, missing, pages, path } from '../.ssr/entry-server.js'

const dist = fileURLToPath(new URL('../dist', import.meta.url))
const template = await readFile(dist + '/index.html', 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const site = company.siteUrl?.replace(/\/$/, '')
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
  if (site && route.page !== 'notfound')
    head.push(
      `<link rel="canonical" href="${site}${path(route.lang, route.page)}">`,
      ...['en', 'el'].map((l) => `<link rel="alternate" hreflang="${l}" href="${site}${path(l, route.page)}">`),
      `<meta property="og:image" content="${site}/img/og.jpg">`,
    )
  return template
    .replace('<html lang="en">', `<html lang="${route.lang}">`)
    .replace(/<title>.*<\/title>/, () => `<title>${esc(title)}</title>`)
    .replace('<!--head-->', () => head.join('\n'))
    .replace('<!--app-->', () => render(route))
}

for (const lang of ['en', 'el'])
  for (const page of pages) {
    const dir = dist + path(lang, page)
    await mkdir(dir, { recursive: true })
    await writeFile(dir + 'index.html', html({ lang, page }))
  }
await writeFile(dist + '/404.html', html({ lang: 'en', page: 'notfound' }))
await writeFile(dist + '/robots.txt', 'User-agent: *\nAllow: /\n' + (site ? `Sitemap: ${site}/sitemap.xml\n` : ''))
if (site) {
  const urls = ['en', 'el'].flatMap((l) => pages.map((p) => `<url><loc>${site}${path(l, p)}</loc></url>`))
  await writeFile(dist + '/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`)
}
await rm(fileURLToPath(new URL('../.ssr', import.meta.url)), { recursive: true })
console.log(`Prerendered ${pages.length * 2 + 1} pages.`)
if (missing().length) console.warn('\nWARNING: not ready to publish, missing in src/company.js:\n' + missing().map((m) => '  - ' + m).join('\n'))
