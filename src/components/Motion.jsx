import { motion as Motion, useReducedMotion } from 'framer-motion'

export function Reveal({ children, className = '', delay = 0 }) {
  const reduced = useReducedMotion()
  return <Motion.div className={className} initial={{ opacity: 0, y: reduced ? 0 : 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .1 }} transition={{ duration: reduced ? 0 : .75, delay, ease: [.22, 1, .36, 1] }}>{children}</Motion.div>
}

export function Title({ children }) {
  const reduced = useReducedMotion()
  return <h1 className="display-title">{children.split('|').map((line, i) => <span className="title-mask" key={line}><Motion.span initial={{ y: reduced ? 0 : '110%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: .12 + i * .12, ease: [.22, 1, .36, 1] }}>{line}</Motion.span></span>)}</h1>
}
