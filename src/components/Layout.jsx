import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion as Motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function Layout({ children }) {
  const { pathname } = useLocation()
  const [menu, setMenu] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  useEffect(() => {
    if (!menu) return
    const close = e => { if (e.key === 'Escape') setMenu(false) }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [menu])
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Motion.div className="reading-progress" style={{ scaleX: progress }} />
    <header className="header wrap">
      <Link className="wordmark" to="/" onClick={() => setMenu(false)}>anas abid<span>®</span></Link>
      <span className="header-note">Software developer<br />Based in Pakistan</span>
      <button className="menu-toggle" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="navigation" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
      <nav id="navigation" className={menu ? 'nav open' : 'nav'} aria-label="Main navigation">
        {[['/', 'Home'], ['/projects', 'Work'], ['/about', 'About'], ['/contact', 'Let’s talk']].map(([path, label]) => <NavLink key={path} to={path} end onClick={() => setMenu(false)}>{label}{path === '/contact' && <ArrowUpRight size={16} />}</NavLink>)}
      </nav>
    </header>
    <main id="main" tabIndex={-1}><AnimatePresence mode="wait"><Motion.div key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .18 }}>{children}</Motion.div></AnimatePresence></main>
    <footer className="footer wrap"><div className="footer-top"><span className="eyebrow">Have something in mind?</span><Link className="footer-cta" to="/contact">Let’s build it.<ArrowUpRight /></Link></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Anas Abid</span><div><a href="https://github.com/anas-bit" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/anasabid-tm" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="mailto:anas.abid800@gmail.com">Email ↗</a></div><span>Thoughtfully built. Always evolving.</span></div></footer>
  </>
}
