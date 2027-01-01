import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

await assert.rejects(readFile(new URL('../dist/index.html', import.meta.url)), { code: 'ENOENT' })

for (const [lang, domain] of [['el', 'gr'], ['en', 'com']]) {
  const read = file => readFile(new URL('../dist/_pages/' + lang + '/' + file, import.meta.url), 'utf8')
  const site = 'https://www.lukeathensproperties.' + domain
  const sitemap = await read('sitemap.xml')
  assert.ok((await read('robots.txt')).includes(site + '/sitemap.xml'))
  for (const page of ['home', 'legal', 'privacy', 'terms', 'accessibility']) {
    const html = await read(page + '.html')
    const slug = page === 'home' ? '/' : '/' + page + '/'
    assert.ok(html.includes('<html lang="' + lang + '">'))
    assert.ok(html.includes('rel="canonical" href="' + site + slug + '"'))
    assert.ok(sitemap.includes('<loc>' + site + slug + '</loc>'))
    assert.ok(html.includes('href="https://impacttech.gr/"'))
    assert.ok(!html.includes('noindex'))
    for (const [l, suffix] of [['el', 'gr'], ['en', 'com']]) {
      const url = 'https://www.lukeathensproperties.' + suffix + slug
      assert.ok(html.includes('hreflang="' + l + '" href="' + url + '"'))
      assert.ok(html.includes('href="' + url + '" hrefLang="' + l + '"') || html.includes('href="' + url + '" hreflang="' + l + '"'))
    }
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])
    assert.ok(graph['@graph'].some(item => item.url === site + slug))
  }
}
console.log('Both language builds passed.')
