import { perfil } from '../data'
import { useTypewriter } from '../hooks'

const lineas = [
  { cmd: 'whoami', out: 'giuliano_crotti' },
  { cmd: 'cat estudios.txt', out: 'Desarrollo de Software · ESI - UTU' },
  { cmd: 'ls habilidades/', out: 'java/  sql/  linux/  redes/  bash/' },
  { cmd: 'echo $ESTADO', out: 'Disponible para mi primer trabajo ✔' },
]

export default function Hero() {
  const palabra = useTypewriter(perfil.roles)

  return (
    <section id="hero" className="hero">
      <div className="hero-bg" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-text">
          <p className="eyebrow">Hola, soy</p>
          <h1 className="display-title">
            <span className="name">{perfil.nombre}</span>.
          </h1>
          <p className="typed" aria-label={`Trabajo con ${perfil.roles.join(', ')}`}>
            <span aria-hidden="true">
              Trabajo con <span className="typed-word">{palabra}</span>
              <span className="caret" />
            </span>
          </p>
          <p className="subtitle">{perfil.subtitulo}</p>
          <div className="cta-group">
            <a href="#projects" className="btn btn-primary">Ver Proyectos</a>
            <a href={`mailto:${perfil.email}`} className="btn btn-outline">Contactarme</a>
          </div>
        </div>

        <div className="terminal" aria-label="Terminal decorativa con datos de Giuliano">
          <div className="terminal-bar">
            <span /><span /><span />
            <p>giuliano@portfolio: ~</p>
          </div>
          <div className="terminal-body">
            {lineas.map((l, i) => (
              <div key={l.cmd} className="term-line" style={{ animationDelay: `${0.4 + i * 0.7}s` }}>
                <p><span className="prompt">$</span> {l.cmd}</p>
                <p className="term-out">{l.out}</p>
              </div>
            ))}
            <p className="term-line" style={{ animationDelay: `${0.4 + lineas.length * 0.7}s` }}>
              <span className="prompt">$</span> <span className="caret" />
            </p>
          </div>
        </div>
      </div>
      <a href="#about" className="scroll-hint" aria-label="Bajar a Sobre mí">
        <span />
      </a>
    </section>
  )
}
