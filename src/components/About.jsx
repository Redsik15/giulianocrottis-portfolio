import { useLang } from '../lang.jsx'
import Reveal from './Reveal'

export default function About() {
  const { t } = useLang()
  const sobreMi = t.sobreMi
  const [p1, p2a, p2b] = sobreMi.texto
  return (
    <section id="about" className="section">
      <div className="container narrow">
        <Reveal as="h2" className="section-title left">{sobreMi.titulo}</Reveal>
        <Reveal as="p" className="content-text" delay={80}>{p1}</Reveal>
        <Reveal as="p" className="content-text" delay={140}>
          {p2a}<strong>{sobreMi.negrita}</strong>{p2b}
        </Reveal>
        <div className="highlights">
          {sobreMi.destacados.map((d, i) => (
            <Reveal key={d.titulo} className="highlight" delay={200 + i * 100}>
              <p className="highlight-title">{d.titulo}</p>
              <p>{d.texto}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
