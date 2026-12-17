import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import BackToTop from './components/BackToTop'
import { perfil } from './data'
import { useTheme } from './hooks'
import { useLang } from './lang.jsx'

const anio = new Date().getFullYear()

export default function App() {
  const [theme, toggleTheme] = useTheme()
  const { t } = useLang()
  return (
    <>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer className="footer">
        <p>&copy; {anio} {perfil.nombre}. {t.footer}</p>
      </footer>
      <BackToTop />
    </>
  )
}
