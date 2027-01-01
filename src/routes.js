export const pages = ['home', 'legal', 'privacy', 'terms', 'accessibility']
import { company } from './company.js'

export const origins = { en: company.siteUrl, el: 'https://www.lukeathensproperties.gr' }
export const slug = page => page === 'home' ? '/' : '/' + page + '/'
export const canonical = (lang, page) => origins[lang] + slug(page)
export const domains = import.meta.env.MODE === 'domains'
export const path = (lang, page) => domains ? canonical(lang, page) : (lang === 'el' ? '/el' : '') + slug(page)

export function resolve(pathname) {
  const parts = pathname.replace(/index\.html$/, '').split('/').filter(Boolean)
  const lang = parts[0] === 'el' ? 'el' : 'en'
  if (lang === 'el') parts.shift()
  const page = parts[0] ?? 'home'
  return { lang, page: parts.length < 2 && pages.includes(page) ? page : 'notfound' }
}
