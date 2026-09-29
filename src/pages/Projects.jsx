import { useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Search, Maximize2, X } from 'lucide-react'
import { Reveal, Title } from '../components/Motion'
import ProjectCard, { ProjectVisual } from '../components/ProjectCard'
import { projects } from '../data/projects'

const categories = ['All work', 'Products', 'Web platforms', 'Websites', 'Commerce', 'Backend systems', 'Documentation']

export default function Projects() {
  const [filter, setFilter] = useState('All work')
  const [query, setQuery] = useState('')
  const filtered = projects.filter(project => {
    const categoryMatches = filter === 'All work' || project.category === filter
    const text = [project.name, project.alias, project.description, ...project.stack].join(' ').toLowerCase()
    return categoryMatches && text.includes(query.trim().toLowerCase())
  })

  return (
    <section className="wrap page-section">
      <span className="eyebrow">The project index / {projects.length} projects</span>
      <Title>Work, with|purpose.</Title>
      <div className="project-index-intro">
        <p>Products, platforms and the systems behind them.<br />Explore the scope, interface and technology of each project.</p>
        <div className="collection-toolbar">
          <div className="filters" aria-label="Filter projects">
            {categories.map(category => <button key={category} aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>)}
          </div>
          <label className="project-search"><Search size={16} /><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Find a project or technology" aria-label="Search projects" /></label>
        </div>
        <p className="results-count" role="status">{filtered.length} {filtered.length === 1 ? 'project' : 'projects'}</p>
      </div>
      {filtered.length ? <div className="project-grid" key={`${filter}-${query}`}>{filtered.map(project => <ProjectCard project={project} key={project.id} index={projects.indexOf(project)} />)}</div> : <div className="empty-results"><h2>No projects found.</h2><p>Try another name or technology.</p><button className="text-link" onClick={() => { setFilter('All work'); setQuery('') }}>Reset filters <ArrowUpRight size={18} /></button></div>}
    </section>
  )
}

export function ProjectDetail() {
  const { id } = useParams()
  const dialog = useRef(null)
  const [preview, setPreview] = useState(null)
  const project = projects.find(item => item.id === id)
  if (!project) return <section className="wrap page-section"><Title>Project not found.</Title><Link className="text-link" to="/projects">Back to projects <ArrowLeft /></Link></section>
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  function openPreview(src, caption) {
    setPreview({ src, caption })
    dialog.current.showModal()
  }
  return (
    <article className="wrap page-section project-detail">
      <Link className="text-link back-link" to="/projects"><ArrowLeft size={17} /> All projects</Link>
      <span className="eyebrow">{project.type}</span>
      <Title>{project.name}</Title>
      <p className="detail-lead">{project.tagline}</p>
      <Reveal><ProjectVisual project={project} /></Reveal>
      {project.image && <button className="text-link expand-preview" onClick={() => openPreview(project.image, project.imageAlt || project.name)}>View full preview <Maximize2 size={15} /></button>}
      <div className="detail-grid">
        <span className="eyebrow">Project overview</span>
        <div>
          <h2>{project.description}</h2>
          <p>{project.detail}</p>
          <div className="detail-columns">
            <div><h3>Inside the project</h3><ul>{project.scope.map(item => <li key={item}>{item}</li>)}</ul></div>
            <div><h3>Built with</h3><ul>{project.stack.map(item => <li key={item}>{item}</li>)}</ul></div>
          </div>
        </div>
      </div>
      {project.gallery?.map(item => <figure className="project-gallery" key={item.src}><button onClick={() => openPreview(item.src, item.caption)} aria-label={`Expand ${item.caption}`}><img src={item.src} alt={item.caption} loading="lazy" /></button><figcaption>{item.caption}</figcaption></figure>)}
      <Link className="next-project" to={`/projects/${next.id}`}><span className="eyebrow">Next project</span><span>{next.name}<ArrowUpRight /></span></Link>
      <dialog className="preview-dialog" ref={dialog} onClick={event => { if (event.target === event.currentTarget) dialog.current.close() }}>
        <button className="preview-close" aria-label="Close preview" onClick={() => dialog.current.close()}><X /></button>
        {preview && <figure><img src={preview.src} alt={preview.caption} /><figcaption>{preview.caption}</figcaption></figure>}
      </dialog>
    </article>
  )
}
