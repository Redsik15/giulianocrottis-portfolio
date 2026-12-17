import { useState } from 'react'
import { categoriasProyecto, proyectos, sigeru } from '../data'
import Reveal from './Reveal'
import Lightbox from './Lightbox'

function SiGeRUCard() {
  const [tab, setTab] = useState('video')
  const [lb, setLb] = useState(null)

  return (
    <article className="card featured">
      <div className="featured-info">
        <span className="badge">Proyecto destacado</span>
        <p className="project-meta">{sigeru.meta}</p>
        <h3>{sigeru.titulo}</h3>
        <p>{sigeru.descripcion}</p>
        <ul className="chips">
          {sigeru.tecnologias.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <a href={sigeru.enlace.url} target="_blank" rel="noreferrer" className="project-link">
          {sigeru.enlace.texto} <span aria-hidden="true">→</span>
        </a>
      </div>

      <div className="featured-media">
        <div className="tabs" role="tablist" aria-label="Ver SiGeRU">
          {[['video', 'Video demo'], ['capturas', 'Capturas']].map(([id, label]) => (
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
            Tu navegador no puede reproducir el video. <a href={sigeru.video}>Descargalo acá</a>.
          </video>
        ) : (
          <div className="gallery">
            {sigeru.capturas.map((c, i) => (
              <button key={c.src} className="gallery-item" onClick={() => setLb(i)} aria-label={`Ampliar: ${c.titulo}`}>
                <img src={c.src} alt={c.alt} loading="lazy" />
                <span>{c.titulo}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {lb !== null && (
        <Lightbox images={sigeru.capturas} index={lb} onClose={() => setLb(null)} onChange={setLb} />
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

export default function Projects() {
  const [filtro, setFiltro] = useState('Todos')
  const muestraSigeru = filtro === 'Todos' || filtro === 'Desarrollo web'
  const lista = proyectos.filter((p) => filtro === 'Todos' || p.categoria === filtro)

  return (
    <section id="projects" className="section alt">
      <div className="container">
        <Reveal as="h2" className="section-title">Proyectos Destacados</Reveal>

        <Reveal className="filters" role="group" aria-label="Filtrar proyectos">
          {categoriasProyecto.map((c) => (
            <button key={c} className={filtro === c ? 'active' : ''} aria-pressed={filtro === c} onClick={() => setFiltro(c)}>
              {c}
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
              <article className="card project-card" onMouseMove={tilt} onMouseLeave={untilt}>
                <p className="project-meta">{p.categoria}</p>
                <h3>{p.titulo}</h3>
                <p>{p.descripcion}</p>
                <ul className="chips small">
                  {p.etiquetas.map((t) => <li key={t}>{t}</li>)}
                </ul>
                {p.enlace && (
                  <a href={p.enlace.url} target="_blank" rel="noreferrer" className="project-link">
                    {p.enlace.texto} <span aria-hidden="true">→</span>
                  </a>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
