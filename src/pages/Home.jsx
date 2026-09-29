import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { motion as Motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { Reveal, Title } from '../components/Motion'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'

export default function Home() {
  const hero = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] })
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 65])
  const y = useTransform(scrollYProgress, [0, 1], [0, 100])
  return <>
    <section className="hero wrap" ref={hero}>
      <Reveal><div className="hero-kicker"><span className="eyebrow">Independent thinking. Thoughtful engineering.</span><span className="edition">PORTFOLIO — 2026</span></div></Reveal>
      <div className="hero-center"><Title>Built with intent.|Made to matter.</Title><Motion.div className="hero-art" aria-hidden="true" style={reduced ? {} : { rotate, y }}><div className="sculpture">{Array.from({ length: 12 }, (_, i) => <span key={i} style={{ '--i': i }} />)}</div><span className="art-coordinate">FORM / FUNCTION — 001</span></Motion.div></div>
      <Reveal delay={.3} className="hero-bottom"><div className="intro-profile"><img src="/profile-picture.jpg" alt="Anas Abid" width="50" height="50" /><div className="intro-label">Anas Abid<br /><span>Software Developer & Technical Manager</span></div></div><p>I turn complex requirements into clear, dependable software. From the systems behind a business to the interfaces people use every day.</p><a className="circle-link" href="#selected-work" aria-label="Scroll to selected work"><ArrowDown /></a></Reveal>
    </section>
    <section id="selected-work" className="work-section wrap"><Reveal className="section-heading"><div><span className="eyebrow">01 / Selected work</span><h2>A few of the<br />things I’ve built.</h2></div><p>Selected products, platforms and<br />websites from my work.</p><Link className="text-link" to="/projects">View all {projects.length} projects <ArrowUpRight size={19} /></Link></Reveal><div className="project-grid">{projects.filter(project => project.featured).map((project, i) => <ProjectCard project={project} index={i} key={project.id} />)}</div></section>
    <section className="approach-section"><div className="wrap approach-grid"><Reveal><span className="eyebrow">02 / The way I work</span><h2>Good software.<br />All the way down.</h2><Link to="/about" className="text-link">A little about me <ArrowUpRight size={19} /></Link></Reveal><div>{[['01', 'Understand the problem', 'Start with the people, the workflow and the constraints. The right questions make the implementation simpler.'], ['02', 'Build the right foundation', 'Clear APIs, deliberate data models and maintainable code. Decisions that hold up beyond the first release.'], ['03', 'Care about the details', 'Responsive interfaces, useful feedback and considered interactions. The small things are part of the product.']].map(([number, title, text]) => <Reveal className="approach-row" key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></Reveal>)}</div></div></section>
  </>
}
