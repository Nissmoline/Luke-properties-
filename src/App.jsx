import { useState } from 'react'
import { company } from './company.js'
import { path } from './routes.js'
import { text } from './text.js'
import { legal } from './legal.js'
import { useReveal, useScrollProgress } from './hooks.js'
import Drawing from './Drawing.jsx'

const Arrow = ({ to = 'out' }) => (
  <svg className="arrow" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
    <path d={{ out: 'M2 10 10 2M4 2h6v6', down: 'M6 1v10M2 7l4 4 4-4', up: 'M6 11V1M2 5l4-4 4 4' }[to]} />
  </svg>
)

const Photo = ({ sizes, ...img }) => (
  <picture>
    {['avif', 'webp'].map((f) => (
      <source key={f} type={`image/${f}`} sizes={sizes} srcSet={`/img/athens-768.${f} 768w, /img/athens-1536.${f} 1536w`} />
    ))}
    <img src="/img/athens.png" width="1536" height="1024" {...img} />
  </picture>
)

const Label = ({ n, children }) => (
  <p className="label">{n && <>{n}<span aria-hidden="true"> / </span></>}{children}</p>
)

function Header({ lang, page, t }) {
  const [expanded, setExpanded] = useState(false)
  const home = page === 'home' ? '' : path(lang, 'home')
  return (
    <header className="header" onBlur={e => {
      if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setExpanded(false)
    }} onKeyDown={e => {
      if (expanded && e.key === 'Escape') {
        e.currentTarget.querySelector('.menu-toggle').focus()
        setExpanded(false)
      }
    }} onClick={e => { if (e.target.closest('a')) setExpanded(false) }}>
      <a className="logo" href={home || '#top'} aria-label="Luke Athens Properties">LUKE<small>ATHENS PROPERTIES</small></a>
      <button type="button" className="menu-toggle" aria-label={t.nav.label} aria-controls="main-nav" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
        <span /><span />
      </button>
      <nav id="main-nav" className="nav" aria-label={t.nav.label}>
        <a href={`${home}#about`}>{t.nav.about}</a>
        <a href={`${home}#work`}>{t.nav.work}</a>
      </nav>
      <div className="header-end">
        <nav className="langs" aria-label={t.nav.language}>
          {[['en', 'EN', 'English'], ['el', 'ΕΛ', 'Ελληνικά']].map(([l, short, name]) => (
            <a key={l} href={path(l, page === 'notfound' ? 'home' : page)} onClick={e => {
              if (page === 'home') e.currentTarget.hash = location.hash
            }} hrefLang={l} lang={l} aria-label={`${short} – ${name}`} aria-current={l === lang ? 'true' : undefined}>{short}</a>
          ))}
        </nav>
        <a className="btn btn-dark" href={`${home}#contact`}>{t.nav.contact} <Arrow /></a>
      </div>
    </header>
  )
}

function Hero({ t }) {
  const ref = useScrollProgress((p, el) => el.style.setProperty('--hero', p))
  return (
    <section className="hero" ref={ref}>
      <div className="hero-photo"><Photo sizes="(max-width: 760px) 150vw, 100vw" alt="" fetchPriority="high" /></div>
      <div className="hero-text">
        <p className="label">{t.label}</p>
        <h1><span className="line"><span>{t.title[0]}</span></span> <span className="line"><em>{t.title[1]}</em></span></h1>
        <a className="btn btn-light" href="#work">{t.cta} <Arrow to="down" /></a>
      </div>
      <p className="caption">{t.caption}</p>
    </section>
  )
}

function About({ t, lang }) {
  const ref = useReveal()
  return (
    <section className="section" id="about">
      <Label n="01">{t.label}</Label>
      <div className="reveal" ref={ref}>
        <h2>{t.title}</h2>
        <p className="lead">{t.body}</p>
        <dl className="facts">
          {t.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
        <a className="link" href={path(lang, 'legal')}>{t.more}</a>
      </div>
    </section>
  )
}

// Pinned scene: the drawing is traced, then the building fills in from the left.
// Without JavaScript or with reduced motion it is simply the finished state.
function Scene({ t }) {
  const [step, setStep] = useState(null)
  const ref = useScrollProgress((p, el) => {
    // The first lines appear while the sheet is still scrolling into view.
    const entered = Math.min(1, Math.max(0, 1 - el.getBoundingClientRect().top / innerHeight))
    el.style.setProperty('--draw', entered * 0.4 + Math.min(1, p / 0.45) * 0.6)
    el.style.setProperty('--fill', Math.min(1, Math.max(0, (p - 0.42) / 0.45)))
    setStep(Math.min(3, Math.floor(p * 4)))
  }, true)
  return (
    <section className={step === null ? 'scene' : 'scene live'} ref={ref}>
      <div className="stage">
        <div className="scene-text">
          <Label>{t.label}</Label>
          <h2 className="steps">
            {t.steps.map(([verb, note], i) => (
              <span key={verb} className={step === null || i === step ? 'step on' : 'step'}>
                <span className="verb">{verb}</span> <span className="note">{note}</span>
              </span>
            ))}
          </h2>
        </div>
        <div className="sheet">
          <Drawing />
          <div className="built"><Photo sizes="(max-width: 760px) 130vw, 75vw" alt={t.alt} loading="lazy" /></div>
        </div>
      </div>
    </section>
  )
}

const details = ['sales', 'stays', 'build']
function Work({ t }) {
  const [shown, setShown] = useState(0)
  const ref = useReveal()
  return (
    <section className="section work" id="work">
      <div>
        <Label n="02">{t.label}</Label>
        <div className="work-photo" aria-hidden="true">
          {details.map((d, i) => <img key={d} className={i === shown ? 'on' : ''} src={`/img/${d}.webp`} width="720" height="828" alt="" loading="lazy" />)}
        </div>
      </div>
      <div className="reveal" ref={ref}>
        <h2 className="sr">{t.title}</h2>
        {t.items.map(([title, body], i) => (
          <details key={title} open={i === 0} onToggle={(e) => e.currentTarget.open && setShown(i)}>
            <summary><h3>{title}</h3><span className="sign" aria-hidden="true" /></summary>
            <p>{body}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

function Contact({ t, lang }) {
  const [copied, setCopied] = useState(false)
  const ref = useReveal()
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(company.phone.text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch { /* clipboard blocked: the number is on screen and can be selected */ }
  }
  return (
    <section className="section contact" id="contact">
      <div className="contact-intro">
        <Label n="03">{t.label}</Label>
        <h2>{t.title[0]} <em>{t.title[1]}</em></h2>
        <Drawing />
      </div>
      <div className="reveal contact-info" ref={ref}>
        <div className="contact-row">
          <span>{t.phone}</span>
          <a className="phone" href={company.phone.href}>{company.phone.text}<Arrow /></a>
          <button className="copy-number" type="button" onClick={copy}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V3H3v12h2"/></svg>
            <span aria-live="polite">{copied ? t.copied : t.copy}</span>
          </button>
        </div>
        <dl className="facts">
          <div><dt>{t.address}</dt><dd>{company.address[lang]}</dd></div>
          {company.email && <div><dt>{t.email}</dt><dd><a href={`mailto:${company.email}`}>{company.email}</a></dd></div>}
        </dl>
      </div>
    </section>
  )
}

function Footer({ t, lang, page }) {
  const f = t.footer
  return (
    <footer className="footer">
      <div className="footer-main">
        <div>
          <h2 className="label">{f.company}</h2>
          <p>{company.legalName[lang]}</p>
          <p>{company.address[lang]}</p>
          <p><a href={company.phone.href}>{company.phone.text}</a></p>
          {company.email && <p><a href={`mailto:${company.email}`}>{company.email}</a></p>}
        </div>
        <nav aria-label={f.pages}>
          {['legal', 'privacy', 'terms', 'accessibility'].map((p) => (
            <a key={p} href={path(lang, p)} aria-current={p === page ? 'page' : undefined}>{legal[lang][p].title}</a>
          ))}
        </nav>
      </div>
      <div className="footer-end"><span>© 2027 Luke Athens Properties</span>
        <span className="credit">{lang === 'el' ? 'Δημιουργία ιστοσελίδας από' : 'Website by'} <a href="https://impacttech.gr/">ImpactTech</a></span>
        <a href="#top">{f.top} <Arrow to="up" /></a></div>
    </footer>
  )
}

// Turns the few external domains mentioned in the legal texts into links.
const domains = /(publicity\.businessportal\.gr|synigoroskatanaloti\.gr|dpa\.gr)/
const linked = (s) => s.split(domains).map((part, i) => (i % 2 ? <a key={i} href={`https://${part === 'publicity.businessportal.gr' ? '' : 'www.'}${part}`} rel="noopener">{part}</a> : part))

function Block({ block }) {
  if (!block) return null
  if (typeof block === 'string') return <p>{linked(block)}</p>
  if (block.list) return <ul>{block.list.map((x) => <li key={x}>{x}</li>)}</ul>
  return (
    <dl className="rows">
      {block.rows.filter(Boolean).map(([k, v, href]) => <div key={k}><dt>{k}</dt><dd>{href ? <a href={href}>{v}</a> : v}</dd></div>)}
    </dl>
  )
}

function LegalPage({ lang, page }) {
  const { title, intro, sections } = legal[lang][page]
  return (
    <article className="legal">
      <header>
        <h1>{title}</h1>
        <p className="lead">{intro}</p>
        {page === 'legal' && (
        <dl className="registry">
          <div><dt>{text[lang].footer.gemi}</dt><dd>{company.gemi}</dd></div>
          <div><dt>{text[lang].footer.vat}</dt><dd>EL{company.vat}</dd></div>
          <div><dt>{text[lang].footer.capital}</dt><dd>{text[lang].footer.capitalValue}</dd></div>
        </dl>
        )}
      </header>
      {sections.map(([heading, ...blocks]) => (
        <section key={heading}>
          <h2>{heading}</h2>
          <div>{blocks.map((b, i) => <Block key={i} block={b} />)}</div>
        </section>
      ))}
      <p className="updated">{legal[lang].updated}</p>
    </article>
  )
}

export default function App({ lang, page }) {
  const t = text[lang]
  return (
    <div id="top" className={lang}>
      <a className="skip" href="#main">{t.skip}</a>
      <Header lang={lang} page={page} t={t} />
      <main id="main" tabIndex={-1}>
        {page === 'home' ? (
          <>
            <Hero t={t.hero} />
            <About t={t.about} lang={lang} />
            <Scene t={t.scene} />
            <Work t={t.work} />
            <Contact t={t.contact} lang={lang} />
          </>
        ) : page === 'notfound' ? (
          <article className="legal">
            <header><h1>{t.notFound.title}</h1><p className="lead">{t.notFound.body}</p></header>
            <a className="btn btn-dark" href={path(lang, 'home')}>{t.notFound.back} <Arrow /></a>
          </article>
        ) : (
          <LegalPage lang={lang} page={page} />
        )}
      </main>
      <Footer t={t} lang={lang} page={page} />
    </div>
  )
}
