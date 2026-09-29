import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Projects, { ProjectDetail } from './pages/Projects'
import Contact from './pages/Contact'

export default function App() {
  return <MotionConfig reducedMotion="user"><BrowserRouter><Layout><Routes><Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/projects" element={<Projects />} /><Route path="/projects/:id" element={<ProjectDetail />} /><Route path="/contact" element={<Contact />} /><Route path="*" element={<section className="wrap page-section"><h1>Page not found.</h1><Link className="text-link" to="/">Return home ↗</Link></section>} /></Routes></Layout></BrowserRouter></MotionConfig>
}
