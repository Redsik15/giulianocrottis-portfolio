import { useState } from 'react'
import Reveal from './Reveal'
import { useLang } from '../lang.jsx'

export default function Skills() {
  const { t, lang } = useLang()
  const { habilidades, habilidadesUi: ui } = t
  const grupos = ['*', ...new Set(habilidades.map((h) => h.grupo))]
  const [grupo, setGrupo] = useState('*')
  // Al cambiar de idioma los nombres de los grupos cambian: volver a "Todas"
  const [langPrev, setLangPrev] = useState(lang)
  if (lang !== langPrev) { setLangPrev(lang); setGrupo('*') }

  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal as="h2" className="section-title">{ui.titulo}</Reveal>
        <Reveal className="filters" role="group" aria-label={ui.filtroAria}>
          {grupos.map((g) => (
            <button key={g} className={grupo === g ? 'active' : ''} aria-pressed={grupo === g} onClick={() => setGrupo(g)}>
              {g === '*' ? ui.todas : g}
            </button>
          ))}
        </Reveal>
        <Reveal className="skills-list">
          {habilidades.map((h, i) => {
            const on = grupo === '*' || h.grupo === grupo
            return (
              <span
                key={h.nombre}
                className={`skill-tag ${on ? '' : 'dim'}`}
                style={{ '--i': i }}
              >
                {h.nombre}
              </span>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}
