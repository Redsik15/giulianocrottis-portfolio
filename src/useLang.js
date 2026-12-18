import { createContext, useContext } from 'react'

// Contexto del idioma (lo provee <LangProvider> en lang.jsx).
// Está en su propio archivo para que lang.jsx solo exporte componentes (Fast Refresh).
export const LangContext = createContext(null)

export const useLang = () => useContext(LangContext)
