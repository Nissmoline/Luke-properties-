// Browser checks against a running `npm run preview -- --port 4187`.
// Usage: node scripts/check-site.mjs [folder for screenshots]
import { chromium } from 'playwright-core'
const base = process.env.BASE ?? 'http://localhost:4187'
const shots = process.argv[2]
const browser = await chromium.launch({ channel: 'chrome' })
const problems = []
const fail = (m) => problems.push(m)
const pages = ['', 'legal/', 'privacy/', 'terms/', 'accessibility/'].flatMap((p) => ['/' + p, '/el/' + p])

async function open(url, opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...opts })
  const page = await ctx.newPage()
  page.on('console', (m) => m.type() === 'error' && fail(`${url}: console: ${m.text()}`))
  page.on('pageerror', (e) => fail(`${url}: ${e.message}`))
  page.on('request', (r) => !r.url().startsWith(base) && !r.url().startsWith('data:') && fail(`${url}: external request ${r.url()}`))
  await page.goto(base + url, { waitUntil: 'load' })
  return { page, ctx }
}

// Layout at every width, every page
const layout = [320, 390, 768, 1024, 1440].map(async (width) => {
  const { page, ctx } = await open('/', { viewport: { width, height: width < 760 ? 800 : 900 } })
  for (const url of pages) {
    await page.goto(base + url, { waitUntil: 'load' })
    const r = await page.evaluate(() => ({
      over: document.documentElement.scrollWidth - innerWidth,
      h1: document.querySelectorAll('h1').length,
      lang: document.documentElement.lang,
      cut: [...document.querySelectorAll('a,button,h1,h2,h3,dd,.verb')].filter((e) => { const b = e.getBoundingClientRect(); return b.width && !e.matches('.skip, .sr, .hero h1') && (b.right > innerWidth + 1 || b.left < -1 || e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline') }).map((e) => e.className + ':' + e.textContent.slice(0, 30)),
      keep: document.cookie.length + localStorage.length + sessionStorage.length,
    }))
    if (r.over > 0) fail(`${url} @${width}: horizontal scroll ${r.over}px`)
    if (r.h1 !== 1) fail(`${url}: ${r.h1} h1`)
    if (r.lang !== (url.startsWith('/el') ? 'el' : 'en')) fail(`${url}: lang ${r.lang}`)
    if (r.cut.length) fail(`${url} @${width}: cut off: ${r.cut.join(', ')}`)
    if (r.keep) fail(`${url}: stores data on the device`)
  }
  await ctx.close()
})

// Behaviour
async function behaviour() {
  const { page, ctx } = await open('/')
  const d = page.locator('details')
  const state = () => d.evaluateAll((x) => x.map((e) => +e.open).join(''))
  if ((await state()) !== '100') fail('first row should be open')
  await d.nth(1).locator('summary').focus(); await page.keyboard.press('Enter')
  await d.nth(2).locator('summary').focus(); await page.keyboard.press('Space')
  if ((await state()) !== '111') fail('rows are not independent: ' + (await state()))
  if ((await page.locator('a[href^="tel:"]').first().getAttribute('href')) !== 'tel:+306936747531') fail('tel')
  const broken = await page.evaluate(() => [...document.querySelectorAll('a[href^="#"]')].filter((a) => !document.getElementById(a.hash.slice(1))).map((a) => a.hash))
  if (broken.length) fail('broken anchors ' + broken)
  const links = await page.evaluate(() => [...new Set([...document.querySelectorAll('a[href^="/"]')].map((a) => a.pathname))])
  for (const l of links) if ((await page.request.get(base + l)).status() !== 200) fail('broken link ' + l)
  await page.goto(base + '/'); await page.keyboard.press('Tab')
  if (!(await page.evaluate(() => document.activeElement.matches('.skip')))) fail('skip link is not first')
  for (let i = 0; i < 20; i++) {
    await page.keyboard.press('Tab')
    const bare = await page.evaluate(() => { const e = document.activeElement; return e !== document.body && getComputedStyle(e).outlineStyle === 'none' ? e.outerHTML.slice(0, 80) : '' })
    if (bare) fail('no focus ring: ' + bare)
  }
  await ctx.close()
}
async function fallback(name, opts) {
  const { page, ctx } = await open('/', opts)
  const live = await page.locator('.scene.live').count()
  const hidden = await page.locator('.pre').count()
  if (live || hidden) fail(`${name}: motion is still active`)
  await ctx.close()
}
async function pictures(name, url, width, height, stops) {
  const { page, ctx } = await open(url, { viewport: { width, height } })
  await page.waitForTimeout(2000)
  for (const [label, sel, f] of stops) {
    await page.evaluate(([s, f]) => { const e = document.querySelector(s); const r = e.getBoundingClientRect(); scrollTo({ top: scrollY + r.top - (f == null ? 80 : 0) + (f ?? 0) * (r.height - innerHeight), behavior: 'instant' }) }, [sel, f])
    await page.waitForTimeout(1300)
    await page.screenshot({ path: `${shots}/${name}-${label}.png` })
  }
  await ctx.close()
}
const home = [['hero', '#top'], ['about', '#about'], ['draw', '.scene', 0.3], ['mid', '.scene', 0.64], ['built', '.scene', 1], ['work', '#work'], ['contact', '#contact'], ['foot', '.footer']]
await Promise.all([
  ...layout, behaviour(),
  fallback('no JavaScript', { javaScriptEnabled: false }), fallback('reduced motion', { reducedMotion: 'reduce' }),
  ...(shots ? [pictures('d', '/', 1440, 900, home), pictures('m', '/', 390, 844, home), pictures('el', '/el/', 1440, 900, home), pictures('legal', '/legal/', 1440, 900, [['a', '#top'], ['b', '.legal section:nth-of-type(4)']]), pictures('legalm', '/el/legal/', 390, 844, [['a', '#top']])] : []),
])
await browser.close()
console.log(problems.length ? [...new Set(problems)].join('\n') : 'All checks passed.')
process.exit(problems.length ? 1 : 0)
