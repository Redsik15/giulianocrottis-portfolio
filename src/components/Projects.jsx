import { useState } from 'react'
import { enIdioma, sigeru } from '../data'
import { useLang } from '../useLang'
import Reveal from './Reveal'
import Lightbox from './Lightbox'

function SiGeRUCard() {
  const { t, lang } = useLang()
  const ui = t.proyectosUi
  const s = t.sigeru
  const capturas = enIdioma(sigeru.capturas, lang)
  const [tab, setTab] = useState('video')
  const [lb, setLb] = useState(null)

  return (
    <article className="card featured">
      <div className="featured-info">
        <span className="badge">{ui.destacado}</span>
        <p className="project-meta">{s.meta}</p>
        <h3>{s.titulo}</h3>
        <p>{s.descripcion}</p>
        <div className="role">
          <p className="role-title">{ui.miRol}</p>
          <p className="role-name">{s.rolTitulo}</p>
          <p>{s.rol}</p>
        </div>
        <ul className="chips">
          {s.tecnologias.map((x) => <li key={x}>{x}</li>)}
        </ul>
        <div className="project-links">
          <a href={sigeru.showroom} target="_blank" rel="noreferrer" className="project-link">
            {s.showroomTexto} <span aria-hidden="true">→</span>
          </a>
          <a href={sigeru.enlace} target="_blank" rel="noreferrer" className="project-link">
            {s.enlaceTexto} <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      <div className="featured-media">
        <div className="tabs" role="tablist" aria-label={ui.verSigeru}>
          {[['video', ui.video], ['capturas', ui.capturas]].map(([id, label]) => (
            <button
              key={id}
              role="tab"
              aria-selected={tab === id}
              className={tab === id ? 'active' : ''}
              onClick={() => setTab(id)}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === 'video' ? (
          <video className="project-video" controls preload="none" poster={sigeru.portada}>
            <source src={sigeru.video} type="video/mp4" />
            {ui.sinVideo} <a href={sigeru.video}>{ui.descargarlo}</a>.
          </video>
        ) : (
          <div className="gallery">
            {capturas.map((c, i) => (
              <button key={c.src} className="gallery-item" onClick={() => setLb(i)} aria-label={`${t.ui.ampliar}: ${c.titulo}`}>
                <img src={c.src} alt={c.alt} loading="lazy" />
                <span>{c.titulo}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {lb !== null && (
        <Lightbox images={capturas} index={lb} onClose={() => setLb(null)} onChange={setLb} />
      )}
    </article>
  )
}

// Inclinación 3D suave siguiendo el mouse
function tilt(e) {
  const card = e.currentTarget
  const r = card.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width - 0.5
  const y = (e.clientY - r.top) / r.height - 0.5
  card.style.setProperty('--rx', `${-y * 6}deg`)
  card.style.setProperty('--ry', `${x * 6}deg`)
  card.style.setProperty('--mx', `${(x + 0.5) * 100}%`)
  card.style.setProperty('--my', `${(y + 0.5) * 100}%`)
}
function untilt(e) {
  e.currentTarget.style.setProperty('--rx', '0deg')
  e.currentTarget.style.setProperty('--ry', '0deg')
}

function ProjectCard({ p }) {
  const { t, lang } = useLang()
  const [lb, setLb] = useState(null)
  const imagenes = p.imagenes ? enIdioma(p.imagenes, lang) : null
  const categoria = t.categorias.find((c) => c.id === p.categoria)?.label

  return (
    <article className="card project-card" onMouseMove={tilt} onMouseLeave={untilt}>
      {p.video && (
        <video
          className="project-video project-cover-video"
          controls
          preload="none"
          playsInline
          poster={p.video.poster}
          aria-label={`${t.proyectosUi.video}: ${p.titulo}`}
        >
          <source src={p.video.src} type="video/mp4" />
          {t.proyectosUi.sinVideo} <a href={p.video.src}>{t.proyectosUi.descargarlo}</a>.
        </video>
      )}
      {!p.video && imagenes && (
        <button className="project-cover" onClick={() => setLb(0)} aria-label={t.proyectosUi.verImagenes(imagenes.length)}>
          <img src={imagenes[0].src} alt={imagenes[0].alt} loading="lazy" />
          <span className="cover-count">{t.proyectosUi.verImagenes(imagenes.length)}</span>
        </button>
      )}
      <p className="project-meta">{p.meta ? `${categoria} · ${p.meta}` : categoria}</p>
      <h3>{p.titulo}</h3>
      <p>{p.descripcion}</p>
      <ul className="chips small">
        {p.etiquetas.map((x) => <li key={x}>{x}</li>)}
      </ul>
      {p.enlace && (
        <a href={p.enlace.url} target="_blank" rel="noreferrer" className="project-link">
          {p.enlace.texto} <span aria-hidden="true">→</span>
        </a>
      )}
      {lb !== null && (
        <Lightbox images={imagenes} index={lb} onClose={() => setLb(null)} onChange={setLb} />
      )}
    </article>
  )
}

export default function Projects() {
  const { t } = useLang()
  const ui = t.proyectosUi
  const [filtro, setFiltro] = useState('todos')
  const muestraSigeru = filtro === 'todos' || filtro === 'web'
  const lista = t.proyectos.filter((p) => filtro === 'todos' || p.categoria === filtro)

  return (
    <section id="projects" className="section alt">
      <div className="container">
        <Reveal as="h2" className="section-title">{ui.titulo}</Reveal>

        <Reveal className="filters" role="group" aria-label={ui.filtroAria}>
          {t.categorias.map((c) => (
            <button key={c.id} className={filtro === c.id ? 'active' : ''} aria-pressed={filtro === c.id} onClick={() => setFiltro(c.id)}>
              {c.label}
            </button>
          ))}
        </Reveal>

        <div className="project-grid" key={filtro}>
          {muestraSigeru && (
            <Reveal className="span-all">
              <SiGeRUCard />
            </Reveal>
          )}
          {lista.map((p, i) => (
            <Reveal key={p.titulo} delay={i * 100}>
              <ProjectCard p={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
