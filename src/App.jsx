import { useEffect, useMemo, useState } from 'react'
import {
  profile,
  ui,
  stats,
  services,
  approach,
  experience,
  categories,
  projects,
  skills,
  languages,
  education,
  certifications,
  organizations,
} from './data/content.js'

// Ambil teks sesuai bahasa: { id, en } -> string, string biasa dikembalikan apa adanya.
const tr = (value, lang) => (value && typeof value === 'object' && !Array.isArray(value) ? value[lang] ?? value.id : value)

function Icon({ name, size = 22 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  switch (name) {
    case 'doc':
      return (<svg {...common}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h6" /></svg>)
    case 'code':
      return (<svg {...common}><path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16" /></svg>)
    case 'check':
      return (<svg {...common}><path d="M9 12l2 2 4-4" /><path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z" /></svg>)
    case 'people':
      return (<svg {...common}><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><circle cx="17.5" cy="9" r="2.5" /><path d="M16 14.2A5 5 0 0 1 21.5 19" /></svg>)
    case 'mail':
      return (<svg {...common}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>)
    case 'phone':
      return (<svg {...common}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></svg>)
    case 'pin':
      return (<svg {...common}><path d="M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>)
    case 'github':
      return (<svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0C17.3 4.3 18.3 4.6 18.3 4.6c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z" /></svg>)
    case 'linkedin':
      return (<svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.5V9h3.6v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z" /></svg>)
    case 'download':
      return (<svg {...common}><path d="M12 3v12M7 10l5 5 5-5M5 21h14" /></svg>)
    case 'external':
      return (<svg {...common}><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></svg>)
    case 'close':
      return (<svg {...common}><path d="M6 6l12 12M18 6 6 18" /></svg>)
    case 'arrow':
      return (<svg {...common}><path d="M5 12h14M13 6l6 6-6 6" /></svg>)
    case 'chev-left':
      return (<svg {...common}><path d="M15 6l-6 6 6 6" /></svg>)
    case 'chev-right':
      return (<svg {...common}><path d="M9 6l6 6-6 6" /></svg>)
    case 'menu':
      return (<svg {...common}><path d="M4 7h16M4 12h16M4 17h16" /></svg>)
    default:
      return null
  }
}

function Header({ lang, setLang }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const links = ['about', 'experience', 'projects', 'skills', 'education', 'contact']
  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header__inner">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <span className="brand__mark">{profile.initials}</span>
          <span className="brand__name">{profile.shortName}</span>
        </a>
        <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Navigasi utama">
          {links.map((key) => (
            <a key={key} href={`#${key}`} onClick={() => setOpen(false)}>
              {tr(ui.nav[key], lang)}
            </a>
          ))}
        </nav>
        <div className="header__actions">
          <div className="lang" role="group" aria-label="Bahasa / Language">
            {['id', 'en'].map((code) => (
              <button key={code} type="button" className={lang === code ? 'is-active' : ''} onClick={() => setLang(code)} aria-pressed={lang === code}>
                {code.toUpperCase()}
              </button>
            ))}
          </div>
          <button type="button" className="menu-btn" onClick={() => setOpen((v) => !v)} aria-label="Menu" aria-expanded={open}>
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
  )
}

function Hero({ lang }) {
  return (
    <section className="hero" id="top">
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__text reveal">
          <p className="eyebrow">{tr(ui.hi, lang)}</p>
          <h1 className="hero__name">{profile.name}</h1>
          <div className="hero__roles">
            {profile.roles.map((r) => (
              <span key={r} className="pill pill--light">{r}</span>
            ))}
          </div>
          <p className="hero__tagline">{tr(profile.tagline, lang)}</p>
          <div className="hero__cta">
            <a href="#projects" className="btn btn--primary">
              {tr(ui.viewProjects, lang)} <Icon name="arrow" size={18} />
            </a>
            <a href={profile.cv[lang]} className="btn btn--ghost" download>
              <Icon name="download" size={18} /> {tr(ui.downloadCv, lang)} ({lang.toUpperCase()})
            </a>
          </div>
          <div className="hero__social">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><Icon name="mail" /></a>
            <span className="hero__loc"><Icon name="pin" size={18} /> {tr(profile.location, lang)}</span>
          </div>
        </div>
        <div className="hero__card reveal">
          <div className="avatar">
            {profile.photo ? <img src={profile.photo} alt={profile.name} /> : <span>{profile.initials}</span>}
          </div>
          <div className="hero__card-body">
            <p className="hero__card-title">Junior Software Engineer</p>
            <p className="hero__card-sub">Nusantara Sakti Group</p>
            <div className="hero__card-grid">
              <div><strong>BA</strong><span>Odoo HRIS</span></div>
              <div><strong>Dev</strong><span>Laravel, Kotlin</span></div>
              <div><strong>QA</strong><span>Test, UAT</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function SectionHead({ kicker, title, children }) {
  return (
    <div className="section-head">
      {kicker && <p className="eyebrow">{kicker}</p>}
      <h2>{title}</h2>
      {children}
    </div>
  )
}

function About({ lang }) {
  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHead kicker={tr(ui.aboutTitle, lang)} title={tr(ui.aboutKicker, lang)} />
        <div className="about">
          <div className="about__text">
            {profile.photoCasual && (
              <img className="about__photo" src={profile.photoCasual} alt={profile.name} loading="lazy" />
            )}
            <p className="about__summary">{tr(profile.summary, lang)}</p>
          </div>
          <div className="stats">
            {stats.map((s) => (
              <div className="stat" key={s.value}>
                <strong>{lang === 'en' && s.valueEn ? s.valueEn : s.value}</strong>
                <span>{tr(s.label, lang)}</span>
              </div>
            ))}
          </div>
        </div>

        <h3 className="subhead">{tr(ui.servicesTitle, lang)}</h3>
        <div className="services">
          {services.map((s) => (
            <article className="service" key={s.icon}>
              <div className="service__icon"><Icon name={s.icon} /></div>
              <h4>{tr(s.title, lang)}</h4>
              <p>{tr(s.text, lang)}</p>
            </article>
          ))}
        </div>

        <h3 className="subhead">{tr(ui.approachTitle, lang)}</h3>
        <ol className="process">
          {approach.map((step, i) => (
            <li key={i}>
              <span className="process__num">0{i + 1}</span>
              <h4>{tr(step.title, lang)}</h4>
              <p>{tr(step.text, lang)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Experience({ lang }) {
  return (
    <section className="section section--tint" id="experience">
      <div className="container">
        <SectionHead kicker={tr(ui.nav.experience, lang)} title={tr(ui.experienceTitle, lang)} />
        <div className="timeline">
          {experience.map((job) => (
            <article className="timeline__item" key={job.company}>
              <div className={`timeline__dot ${job.current ? 'is-current' : ''}`} />
              <div className="timeline__card">
                <div className="timeline__top">
                  <div>
                    <h3>{job.role}</h3>
                    <p className="timeline__company">{job.company}</p>
                  </div>
                  <span className="timeline__period">{tr(job.period, lang)}</span>
                </div>
                <ul>
                  {tr(job.points, lang).map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <div className="tags">
                  {job.tags.map((t) => (
                    <span className="tag" key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCover({ project, lang }) {
  if (project.cover) {
    return <img src={project.cover} alt={tr(project.title, lang)} loading="lazy" />
  }
  if (project.coverStyle === 'journey') {
    return (
      <div className="cover-art cover-art--journey">
        <span className="cover-art__label">Employee Journey</span>
        <div className="journey-mini">
          {project.journey.map((s, i) => (
            <span key={s} style={{ '--i': i }}>{s}</span>
          ))}
        </div>
      </div>
    )
  }
  return (
    <div className="cover-art cover-art--mosque">
      <span className="cover-art__label">MosQue</span>
      <div className="mosque-mini">
        <div><small>ISAK 335</small><strong>5</strong><em>{lang === 'en' ? 'reports' : 'laporan'}</em></div>
        <div><small>UAT</small><strong>126</strong><em>{lang === 'en' ? 'test cases' : 'kasus uji'}</em></div>
        <div><small>{lang === 'en' ? 'Passed' : 'Lulus'}</small><strong>100%</strong><em>UAT</em></div>
      </div>
    </div>
  )
}

function DemoVideo({ project, lang }) {
  const [failed, setFailed] = useState(false)
  if (!project.video || failed) {
    return (
      <div className="demo demo--pending">
        <img src={project.poster} alt={tr(project.title, lang)} loading="lazy" />
        <span className="demo__badge">{tr(ui.videoPending, lang)}</span>
      </div>
    )
  }
  return (
    <div className="demo">
      <video controls preload="metadata" poster={project.poster} playsInline onError={() => setFailed(true)}>
        <source src={project.video} type="video/mp4" onError={() => setFailed(true)} />
      </video>
    </div>
  )
}

function Featured({ lang, onOpen }) {
  const p = projects.find((x) => x.featured)
  if (!p) return null
  return (
    <section className="section featured" id="featured">
      <div className="container featured__inner">
        <div className="featured__text">
          <p className="eyebrow eyebrow--light">{tr(ui.featuredKicker, lang)}</p>
          <h2>{tr(p.title, lang)}</h2>
          <p className="featured__lead">{tr(p.summary, lang)}</p>
          <div className="featured__stats">
            {p.highlights.map((h) => (
              <div key={h.value}><strong>{h.value}</strong><span>{tr(h.label, lang)}</span></div>
            ))}
          </div>
          <div className="tags tags--light">
            {p.tech.slice(0, 6).map((t) => (<span className="tag" key={t}>{t}</span>))}
          </div>
          <button type="button" className="btn btn--primary" onClick={() => onOpen(p.slug)}>
            {tr(ui.featuredCta, lang)} <Icon name="arrow" size={18} />
          </button>
        </div>
        <DemoVideo project={p} lang={lang} />
      </div>
    </section>
  )
}

function Projects({ lang, onOpen }) {
  const [filter, setFilter] = useState('all')
  const list = useMemo(() => (filter === 'all' ? projects : projects.filter((p) => p.categories.includes(filter))), [filter])
  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHead kicker={tr(ui.nav.projects, lang)} title={tr(ui.projectsTitle, lang)}>
          <p className="section-head__lead">{tr(ui.projectsKicker, lang)}</p>
        </SectionHead>
        <div className="filters" role="tablist">
          <button type="button" className={filter === 'all' ? 'is-active' : ''} onClick={() => setFilter('all')}>{tr(ui.allFilter, lang)}</button>
          {categories.map((c) => (
            <button type="button" key={c.key} className={filter === c.key ? 'is-active' : ''} onClick={() => setFilter(c.key)}>
              {tr(c.label, lang)}
            </button>
          ))}
        </div>
        <div className="projects">
          {list.map((p) => (
            <article className="project" key={p.slug}>
              <button type="button" className="project__cover" onClick={() => onOpen(p.slug)} aria-label={`${tr(ui.detail, lang)}: ${tr(p.title, lang)}`}>
                <ProjectCover project={p} lang={lang} />
                <span className="project__year">{p.year}</span>
                {p.featured && <span className="project__badge">Fintech</span>}
              </button>
              <div className="project__body">
                <p className="project__subtitle">{tr(p.subtitle, lang)}</p>
                <h3>{tr(p.title, lang)}</h3>
                <p>{tr(p.summary, lang)}</p>
                <div className="tags">
                  {p.tech.slice(0, 4).map((t) => (
                    <span className="tag" key={t}>{t}</span>
                  ))}
                </div>
                <button type="button" className="link-btn" onClick={() => onOpen(p.slug)}>
                  {tr(ui.detail, lang)} <Icon name="arrow" size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Lightbox({ images, index, lang, onClose, onMove }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onMove(1)
      if (e.key === 'ArrowLeft') onMove(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, onMove])
  const img = images[index]
  return (
    <div className="lightbox" role="dialog" aria-modal="true" onClick={onClose}>
      <button type="button" className="lightbox__close" onClick={onClose} aria-label={tr(ui.close, lang)}><Icon name="close" /></button>
      {images.length > 1 && (
        <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={(e) => { e.stopPropagation(); onMove(-1) }} aria-label="Previous"><Icon name="chev-left" /></button>
      )}
      <figure onClick={(e) => e.stopPropagation()}>
        <img src={img.src} alt={tr(img.caption, lang)} />
        <figcaption>{tr(img.caption, lang)} ({index + 1}/{images.length})</figcaption>
      </figure>
      {images.length > 1 && (
        <button type="button" className="lightbox__nav lightbox__nav--next" onClick={(e) => { e.stopPropagation(); onMove(1) }} aria-label="Next"><Icon name="chev-right" /></button>
      )}
    </div>
  )
}

function ProjectModal({ slug, lang, onClose }) {
  const project = projects.find((p) => p.slug === slug)
  const [shot, setShot] = useState(null)
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape' && shot === null) onClose() }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose, shot])
  if (!project) return null
  const gallery = project.gallery
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={onClose}>
      <div className="modal__panel" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal__close" onClick={onClose} aria-label={tr(ui.close, lang)}><Icon name="close" /></button>
        <div className="modal__hero">
          {project.video ? <DemoVideo project={project} lang={lang} /> : <ProjectCover project={project} lang={lang} />}
        </div>
        <div className="modal__content">
          <p className="project__subtitle">{tr(project.subtitle, lang)}, {project.year}</p>
          <h2 id="modal-title">{tr(project.title, lang)}</h2>
          <p className="modal__lead">{tr(project.summary, lang)}</p>

          <div className="modal__grid">
            <div>
              <h4>{tr(ui.problem, lang)}</h4>
              <p>{tr(project.problem, lang)}</p>
              <h4>{tr(ui.myRole, lang)}</h4>
              <p>{tr(project.role, lang)}</p>
              {project.publication && (
                <p className="publication">{tr(project.publication, lang)}</p>
              )}
            </div>
            <aside>
              <h4>{tr(ui.tech, lang)}</h4>
              <div className="tags">
                {project.tech.map((t) => (<span className="tag" key={t}>{t}</span>))}
              </div>
              {project.links.length > 0 && (
                <>
                  <h4>{tr(ui.links, lang)}</h4>
                  <div className="modal__links">
                    {project.links.map((l) => (
                      <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="btn btn--small">
                        {l.label === 'GitHub' ? <Icon name="github" size={16} /> : <Icon name="external" size={16} />} {l.label}
                      </a>
                    ))}
                  </div>
                </>
              )}
            </aside>
          </div>

          <h4>{tr(ui.features, lang)}</h4>
          <ul className="checklist">
            {tr(project.features, lang).map((f) => (<li key={f}>{f}</li>))}
          </ul>

          {project.workflow && (
            <>
              <h4>{tr(ui.workflow, lang)}</h4>
              <ol className="flow">
                {tr(project.workflow, lang).map((w, i) => (
                  <li key={w}><span>{i + 1}</span><p>{w}</p></li>
                ))}
              </ol>
            </>
          )}

          {project.rules && (
            <>
              <h4>{tr(ui.rules, lang)}</h4>
              <ul className="checklist">
                {tr(project.rules, lang).map((r) => (<li key={r}>{r}</li>))}
              </ul>
            </>
          )}

          {(project.testing || project.documents) && (
            <div className="modal__grid modal__grid--even">
              {project.testing && (
                <div>
                  <h4>{tr(ui.testing, lang)}</h4>
                  <p>{tr(project.testing, lang)}</p>
                </div>
              )}
              {project.documents && (
                <div>
                  <h4>{tr(ui.documents, lang)}</h4>
                  <div className="chips">
                    {tr(project.documents, lang).map((d) => (<span className="chip" key={d}>{d}</span>))}
                  </div>
                </div>
              )}
            </div>
          )}

          {project.journey && (
            <div className="journey">
              {project.journey.map((s, i) => (
                <div className="journey__step" key={s}>
                  <span>{i + 1}</span>
                  <p>{s}</p>
                </div>
              ))}
            </div>
          )}

          {gallery.length > 0 && (
            <>
              <h4>{tr(ui.gallery, lang)}</h4>
              <div className="gallery">
                {gallery.map((g, i) => (
                  <button type="button" key={g.src} className={`gallery__item ${g.portrait ? 'is-portrait' : ''}`} onClick={() => setShot(i)}>
                    <img src={g.src} alt={tr(g.caption, lang)} loading="lazy" />
                    <span>{tr(g.caption, lang)}</span>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
      {shot !== null && (
        <Lightbox
          images={gallery}
          index={shot}
          lang={lang}
          onClose={() => setShot(null)}
          onMove={(d) => setShot((i) => (i + d + gallery.length) % gallery.length)}
        />
      )}
    </div>
  )
}

function Skills({ lang }) {
  return (
    <section className="section section--tint" id="skills">
      <div className="container">
        <SectionHead kicker={tr(ui.nav.skills, lang)} title={tr(ui.skillsTitle, lang)} />
        <div className="skills">
          {skills.map((group) => (
            <article className="skill-group" key={tr(group.title, 'id')}>
              <h3>{tr(group.title, lang)}</h3>
              <div className="chips">
                {group.items.map((item) => (
                  <span className="chip" key={tr(item, 'id')}>{tr(item, lang)}</span>
                ))}
              </div>
            </article>
          ))}
          <article className="skill-group">
            <h3>{tr(ui.languages, lang)}</h3>
            <ul className="langs">
              {languages.map((l) => (
                <li key={tr(l.name, 'id')}><strong>{tr(l.name, lang)}</strong><span>{tr(l.level, lang)}</span></li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  )
}

function Education({ lang }) {
  return (
    <section className="section" id="education">
      <div className="container">
        <SectionHead kicker={tr(ui.nav.education, lang)} title={tr(ui.educationTitle, lang)} />
        <div className="edu">
          <article className="edu__card">
            <p className="eyebrow">{tr(education.period, lang)}</p>
            <h3>{tr(education.degree, lang)}</h3>
            <p className="edu__school">{education.school}</p>
            <span className="pill">{tr(education.gpa, lang)}</span>
          </article>
          <article className="edu__card">
            <p className="eyebrow">{tr(ui.certifications, lang)}</p>
            <ul className="certs">
              {certifications.map((c) => (
                <li key={c.name}><strong>{c.name}</strong><span>{c.year}</span></li>
              ))}
            </ul>
          </article>
        </div>

        <h3 className="subhead">{tr(ui.orgTitle, lang)}</h3>
        <div className="orgs">
          {organizations.map((o) => (
            <article className="org" key={tr(o.role, 'id')}>
              <span className="org__period">{tr(o.period, lang)}</span>
              <h4>{tr(o.role, lang)}</h4>
              <p className="org__name">{o.org}</p>
              <p>{tr(o.text, lang)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact({ lang }) {
  return (
    <section className="section contact" id="contact">
      <div className="container contact__inner">
        <div>
          <p className="eyebrow eyebrow--light">{tr(ui.nav.contact, lang)}</p>
          <h2>{tr(ui.contactTitle, lang)}</h2>
          <p className="contact__text">{tr(ui.contactText, lang)}</p>
          <a href={profile.cv[lang]} className="btn btn--light" download>
            <Icon name="download" size={18} /> {tr(ui.downloadCv, lang)} ({lang.toUpperCase()})
          </a>
        </div>
        <ul className="contact__list">
          <li><a href={`mailto:${profile.email}`}><Icon name="mail" /> <span>{profile.email}</span></a></li>
          <li><a href={profile.whatsapp} target="_blank" rel="noreferrer"><Icon name="phone" /> <span>{profile.phone}</span></a></li>
          <li><a href={profile.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" /> <span>LinkedIn</span></a></li>
          <li><a href={profile.github} target="_blank" rel="noreferrer"><Icon name="github" /> <span>github.com/alyagustiani</span></a></li>
          <li><span className="contact__static"><Icon name="pin" /> <span>{tr(profile.location, lang)}</span></span></li>
        </ul>
      </div>
    </section>
  )
}

export default function App() {
  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'id'
    return localStorage.getItem('lang') || 'id'
  })
  const [openSlug, setOpenSlug] = useState(null)

  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang
  }, [lang])

  // Buka detail proyek lewat URL, misalnya /#proyek-grow
  useEffect(() => {
    const fromHash = () => {
      const m = window.location.hash.match(/^#proyek-(.+)$/)
      setOpenSlug(m ? m[1] : null)
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [])

  const openProject = (slug) => {
    window.location.hash = `proyek-${slug}`
  }
  const closeProject = () => {
    setOpenSlug(null)
    window.history.replaceState(null, '', '#projects')
  }

  return (
    <>
      <Header lang={lang} setLang={setLang} />
      <main>
        <Hero lang={lang} />
        <About lang={lang} />
        <Experience lang={lang} />
        <Featured lang={lang} onOpen={openProject} />
        <Projects lang={lang} onOpen={openProject} />
        <Skills lang={lang} />
        <Education lang={lang} />
        <Contact lang={lang} />
      </main>
      <footer className="footer">
        <div className="container footer__inner">
          <span>© 2026 {profile.name}</span>
          <span>{tr(ui.footer, lang)}</span>
        </div>
      </footer>
      {openSlug && <ProjectModal slug={openSlug} lang={lang} onClose={closeProject} />}
    </>
  )
}
