import { useEffect, useRef, useState } from 'react'

const reduceMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Hace aparecer un elemento suavemente cuando entra en pantalla
export function useReveal() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(reduceMotion)
  useEffect(() => {
    const el = ref.current
    if (!el || visible) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          obs.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [visible])
  return [ref, visible]
}

// Devuelve el id de la sección que se está viendo, para marcarla en el menú
export function useActiveSection(ids) {
  const [active, setActive] = useState('')
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.35
      let current = ''
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= y) current = id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [ids])
  return active
}

// Escribe y borra palabras de una lista, como si alguien las tipeara
export function useTypewriter(words, { type = 90, erase = 45, pause = 1400 } = {}) {
  const [text, setText] = useState(reduceMotion() ? words[0] : '')
  const state = useRef({ word: 0, deleting: false })
  useEffect(() => {
    if (reduceMotion()) return
    const { word, deleting } = state.current
    const full = words[word]
    let delay = deleting ? erase : type
    if (!deleting && text === full) delay = pause
    const t = setTimeout(() => {
      if (!deleting && text === full) {
        state.current.deleting = true
        setText(full.slice(0, -1))
      } else if (deleting && text === '') {
        state.current = { word: (word + 1) % words.length, deleting: false }
        setText(words[(word + 1) % words.length].slice(0, 1))
      } else {
        setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1))
      }
    }, delay)
    return () => clearTimeout(t)
  }, [text, words, type, erase, pause])
  return text
}

// Progreso de scroll de la página (0 a 1)
export function useScrollProgress() {
  const [p, setP] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setP(max > 0 ? window.scrollY / max : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
  return p
}

// Tema claro / oscuro, recordado en el navegador
export function useTheme() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('tema')
    if (saved) return saved
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('tema', theme)
  }, [theme])
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))]
}
