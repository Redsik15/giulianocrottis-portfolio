import { perfil } from '../data'
import { useTypewriter } from '../hooks'
import { useLang } from '../lang.jsx'

function Typed({ roles, prefijo }) {
  const palabra = useTypewriter(roles)
  return (
    <p className="typed" aria-label={`${prefijo} ${roles.join(', ')}`}>
      <span aria-hidden="true">
        {prefijo} <span className="typed-word">{palabra}</span>
        <span className="caret" />
      </span>
    </p>
  )
}

export default function Hero() {
  const { t, lang } = useLang()
  const h = t.hero

  return (
    <section id="hero" className="hero">
      <div className="hero-bg" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-text">
          <img className="hero-foto" src={perfil.foto} alt={perfil.nombre} width="112" height="112" />
          <p className="eyebrow">{h.hola}</p>
          <h1 className="display-title">
            <span className="name">{perfil.nombre}</span>.
          </h1>
          {/* key: al cambiar de idioma el texto que se escribe empieza de nuevo */}
          <Typed key={lang} roles={perfil.roles[lang]} prefijo={h.trabajoCon} />
          <p className="subtitle">{h.subtitulo}</p>
          <div className="cta-group">
            <a href="#projects" className="btn btn-primary">{h.verProyectos}</a>
            <a href="#contact" className="btn btn-outline">{h.contactarme}</a>
            <a href={perfil.cv[lang]} className="btn btn-ghost" download>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14" /></svg>
              {h.descargarCv}
            </a>
          </div>
        </div>

        <div className="terminal" aria-label={h.terminalAria}>
          <div className="terminal-bar">
            <span /><span /><span />
            <p>giuliano@portfolio: ~</p>
          </div>
          <div className="terminal-body" key={lang}>
            {h.terminal.map((l, i) => (
              <div key={l.cmd} className="term-line" style={{ animationDelay: `${0.4 + i * 0.7}s` }}>
                <p><span className="prompt">$</span> {l.cmd}</p>
                <p className="term-out">{l.out}</p>
              </div>
            ))}
            <p className="term-line" style={{ animationDelay: `${0.4 + h.terminal.length * 0.7}s` }}>
              <span className="prompt">$</span> <span className="caret" />
            </p>
          </div>
        </div>
      </div>
      <a href="#about" className="scroll-hint" aria-label={t.ui.bajar}>
        <span />
      </a>
    </section>
  )
}
