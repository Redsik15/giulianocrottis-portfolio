import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { useLang } from '../lang.jsx'

// Visor de capturas en pantalla completa. Se maneja con flechas, Escape o deslizando en el celular.
export default function Lightbox({ images, index, onClose, onChange }) {
  const { t } = useLang()
  const closeRef = useRef(null)
  const touchX = useRef(null)
  const img = images[index]
  const prev = () => onChange((index - 1 + images.length) % images.length)
  const next = () => onChange((index + 1) % images.length)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  })

  // Portal: se dibuja en <body> para que no lo afecte la inclinación de las tarjetas
  return createPortal(
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={img.titulo}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current == null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 50) (dx > 0 ? prev : next)()
        touchX.current = null
      }}
    >
      <button ref={closeRef} className="lb-close" onClick={onClose} aria-label={t.ui.cerrar}>×</button>
      <button className="lb-nav lb-prev" onClick={prev} aria-label={t.ui.anterior}>‹</button>
      <figure key={img.src}>
        <img src={img.src} alt={img.alt} />
        <figcaption>{img.titulo} <span>{index + 1} / {images.length}</span></figcaption>
      </figure>
      <button className="lb-nav lb-next" onClick={next} aria-label={t.ui.siguiente}>›</button>
    </div>,
    document.body,
  )
}
