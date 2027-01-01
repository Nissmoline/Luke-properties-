import { createRoot, hydrateRoot } from 'react-dom/client'
import './styles.css'
import App from './App.jsx'
import { resolve } from './routes.js'

const root = document.getElementById('root')
const route = resolve(location.pathname)
if (root.firstElementChild) hydrateRoot(root, <App {...route} />)
else {
  document.documentElement.lang = route.lang
  createRoot(root).render(<App {...route} />)
}
