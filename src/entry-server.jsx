import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { text } from './text.js'
import { legal } from './legal.js'
export { company, missing } from './company.js'
export { pages, path, origins, canonical, domains } from './routes.js'

export const render = (route) => renderToString(<App {...route} />)
export function meta({ lang, page }) {
  const t = text[lang]
  if (page === 'home') return { title: t.metaTitle, description: t.metaDescription }
  if (page === 'notfound') return { title: `${t.notFound.title} | Luke Athens Properties`, description: t.metaDescription }
  const p = legal[lang][page]
  return { title: `${p.title} | Luke Athens Properties`, description: p.intro }
}
