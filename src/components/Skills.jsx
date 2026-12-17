import { useState } from 'react'
import { habilidades } from '../data'
import Reveal from './Reveal'

const grupos = ['Todas', ...new Set(habilidades.map((h) => h.grupo))]

export default function Skills() {
  const [grupo, setGrupo] = useState('Todas')

  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal as="h2" className="section-title">Habilidades Técnicas</Reveal>
        <Reveal className="filters" role="group" aria-label="Filtrar habilidades">
          {grupos.map((g) => (
            <button key={g} className={grupo === g ? 'active' : ''} aria-pressed={grupo === g} onClick={() => setGrupo(g)}>
              {g}
            </button>
          ))}
        </Reveal>
        <Reveal className="skills-list">
          {habilidades.map((h, i) => {
            const on = grupo === 'Todas' || h.grupo === grupo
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
