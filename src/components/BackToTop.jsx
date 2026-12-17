import { useEffect, useState } from 'react'
import { useLang } from '../lang.jsx'

export default function BackToTop() {
  const [show, setShow] = useState(false)
  const { t } = useLang()
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <a href="#hero" className={`back-to-top ${show ? 'show' : ''}`} aria-label={t.ui.volverArriba}>↑</a>
  )
}
