export const pages = ['home', 'legal', 'privacy', 'terms', 'accessibility']
export const path = (lang, page) => (lang === 'el' ? '/el/' : '/') + (page === 'home' ? '' : page + '/')

export function resolve(pathname) {
  const parts = pathname.replace(/index\.html$/, '').split('/').filter(Boolean)
  const lang = parts[0] === 'el' ? 'el' : 'en'
  if (lang === 'el') parts.shift()
  const page = parts[0] ?? 'home'
  return { lang, page: parts.length < 2 && pages.includes(page) ? page : 'notfound' }
}
