import { createContext, useContext, useEffect, useState } from 'react'
import { textos } from './data'

const LangContext = createContext(null)

// Idioma de la página: se recuerda en el navegador. La primera vez se elige
// inglés solo si el navegador del visitante no está en español.
// También se puede forzar con ?lang=en o ?lang=es en la dirección.
function idiomaInicial() {
  const param = new URLSearchParams(window.location.search).get('lang')
  if (param === 'es' || param === 'en') return param
  const saved = localStorage.getItem('idioma')
  if (saved === 'es' || saved === 'en') return saved
  return (navigator.language || 'es').toLowerCase().startsWith('es') ? 'es' : 'en'
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(idiomaInicial)
  const t = textos[lang]

  useEffect(() => {
    localStorage.setItem('idioma', lang)
    document.documentElement.lang = t.htmlLang
    document.title = t.titulo
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.descripcion)
  }, [lang, t])

  const toggle = () => setLang((l) => (l === 'es' ? 'en' : 'es'))
  return <LangContext.Provider value={{ lang, t, toggle }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)
