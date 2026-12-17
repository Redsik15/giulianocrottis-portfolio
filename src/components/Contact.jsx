import { useState } from 'react'
import { perfil } from '../data'
import Reveal from './Reveal'

export default function Contact() {
  const [copiado, setCopiado] = useState(false)

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(perfil.email)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2200)
    } catch {
      window.location.href = `mailto:${perfil.email}`
    }
  }

  return (
    <section id="contact" className="section alt">
      <div className="container narrow center">
        <Reveal as="h2" className="section-title">Ponte en Contacto</Reveal>
        <Reveal as="p" className="lead">Estoy abierto a oportunidades y colaboraciones.</Reveal>

        <Reveal className="contact-cards" delay={100}>
          <div className="contact-card">
            <p className="contact-label">Email</p>
            <a href={`mailto:${perfil.email}`}>{perfil.email}</a>
            <button className="btn btn-small" onClick={copiar}>
              {copiado ? '¡Copiado!' : 'Copiar email'}
            </button>
          </div>
          <div className="contact-card">
            <p className="contact-label">Teléfono</p>
            <a href={`tel:+598${perfil.telefono.replace(/\D/g, '').replace(/^0/, '')}`}>{perfil.telefono}</a>
            <a className="btn btn-small" href={`tel:+598${perfil.telefono.replace(/\D/g, '').replace(/^0/, '')}`}>Llamar</a>
          </div>
        </Reveal>

        <Reveal className="social-links" delay={180}>
          {perfil.linkedin && (
            <a href={perfil.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          )}
          <a href={perfil.github} target="_blank" rel="noreferrer">GitHub</a>
        </Reveal>
      </div>
      <div className={`toast ${copiado ? 'show' : ''}`} role="status">Email copiado al portapapeles</div>
    </section>
  )
}
