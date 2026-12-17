import { useEffect, useState } from 'react'
import { perfil } from '../data'
import { useActiveSection, useScrollProgress } from '../hooks'
import { useLang } from '../lang.jsx'

const ids = ['about', 'projects', 'skills', 'contact']

export default function Header({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  const { t, toggle } = useLang()
  const nav = t.nav
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(ids)
  const progress = useScrollProgress()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Cerrar el menú con Escape
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container nav">
        <a href="#hero" className="logo" onClick={() => setOpen(false)}>
          {perfil.logo}
        </a>

        <div className="nav-right">
          <ul id="nav-links" className={`nav-links ${open ? 'open' : ''}`}>
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={active === item.id ? 'active' : ''}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            className="icon-btn lang-toggle"
            onClick={toggle}
            aria-label={t.ui.cambiarIdioma}
            title={t.ui.cambiarIdioma}
          >
            {t.ui.idiomaCorto}
          </button>

          <button
            className="icon-btn theme-toggle"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? t.ui.aClaro : t.ui.aOscuro}
            title={theme === 'dark' ? t.ui.temaClaro : t.ui.temaOscuro}
          >
            {theme === 'dark' ? (
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2.5M12 19.5V22M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2 12h2.5M19.5 12H22M4.2 19.8 6 18M18 6l1.8-1.8" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" /></svg>
            )}
          </button>

          <button
            className={`menu-toggle ${open ? 'open' : ''}`}
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? t.ui.cerrarMenu : t.ui.abrirMenu}
            aria-expanded={open}
            aria-controls="nav-links"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} />
    </header>
  )
}
