import { useState } from 'react'
import { contacto, perfil } from '../data'
import { useLang } from '../lang.jsx'
import Reveal from './Reveal'

const tel = `tel:+598${perfil.telefono.replace(/\D/g, '').replace(/^0/, '')}`

function Formulario() {
  const { t } = useLang()
  const ui = t.contactoUi
  const [estado, setEstado] = useState('') // '', 'enviando', 'ok', 'error'

  const enviar = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const datos = Object.fromEntries(new FormData(form))
    if (datos.botcheck) return // campo trampa para bots

    // Sin clave todavía: abrir el correo del visitante con el mensaje armado
    if (!contacto.web3formsKey) {
      const cuerpo = `${datos.mensaje}\n\n${datos.nombre} <${datos.email}>`
      window.location.href = `mailto:${contacto.emailRespaldo}?subject=${encodeURIComponent(ui.asunto(perfil.nombre))}&body=${encodeURIComponent(cuerpo)}`
      return
    }

    setEstado('enviando')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: contacto.web3formsKey,
          subject: ui.asunto(perfil.nombre),
          from_name: 'Portfolio',
          name: datos.nombre,
          email: datos.email,
          message: datos.mensaje,
        }),
      })
      const json = await res.json()
      if (!json.success) throw new Error(json.message)
      setEstado('ok')
      form.reset()
    } catch {
      setEstado('error')
    }
  }

  return (
    <form className="contact-form card" onSubmit={enviar}>
      <div className="form-row">
        <label>
          <span>{ui.nombre}</span>
          <input name="nombre" required autoComplete="name" maxLength={80} />
        </label>
        <label>
          <span>{ui.email}</span>
          <input name="email" type="email" required autoComplete="email" maxLength={120} />
        </label>
      </div>
      <label>
        <span>{ui.mensaje}</span>
        <textarea name="mensaje" required rows={5} maxLength={3000} />
      </label>
      <input type="checkbox" name="botcheck" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn btn-primary" disabled={estado === 'enviando'}>
        {estado === 'enviando' ? ui.enviando : ui.enviar}
      </button>
      <p className={`form-status ${estado}`} role="status">
        {estado === 'ok' && ui.ok}
        {estado === 'error' && ui.error}
      </p>
    </form>
  )
}

export default function Contact() {
  const { t, lang } = useLang()
  const ui = t.contactoUi

  return (
    <section id="contact" className="section alt">
      <div className="container narrow center">
        <Reveal as="h2" className="section-title">{ui.titulo}</Reveal>
        <Reveal as="p" className="lead">{ui.lead}</Reveal>

        <Reveal delay={80}>
          <Formulario />
        </Reveal>

        <Reveal className="contact-cards" delay={140}>
          <div className="contact-card">
            <p className="contact-label">{ui.telefono}</p>
            <a href={tel}>{perfil.telefono}</a>
            <a className="btn btn-small" href={tel}>{ui.llamar}</a>
          </div>
          <div className="contact-card">
            <p className="contact-label">{ui.cv}</p>
            <a href={perfil.cv[lang]} download>CV · PDF</a>
            <a className="btn btn-small" href={perfil.cv[lang]} download>{t.hero.descargarCv}</a>
          </div>
        </Reveal>

        <Reveal className="social-links" delay={180}>
          {perfil.linkedin && (
            <a href={perfil.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          )}
          <a href={perfil.github} target="_blank" rel="noreferrer">GitHub</a>
        </Reveal>
      </div>
    </section>
  )
}
