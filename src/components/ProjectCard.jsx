import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from './Motion'

export function ProjectVisual({ project }) {
  return (
    <div className={`project-visual visual-${project.id} tone-${project.tone || 'stone'} ${project.imageKind === 'screenshot' ? 'screenshot-visual' : ''}`}>
      {project.image ? (
        <img src={project.image} alt={project.imageAlt || `${project.name} project preview`} loading="lazy" width="1200" height="800" />
      ) : project.id === 'myshare' ? (
        <div className="share-art">
          <span className="share-symbol" aria-hidden="true">✳</span>
          <span className="share-wordmark">myshare<span>.</span></span>
          <p>A little from you.<br />A lot for someone.</p>
          <span className="art-caption">FUNDRAISING & COMMUNITY</span>
        </div>
      ) : (
        <div className="brand-art">
          <span className="eyebrow">{project.type}</span>
          <strong>{project.mark || project.name}</strong>
          <span className="brand-art-bottom">{project.stage || 'PROJECT COLLECTION'}<span aria-hidden="true">↗</span></span>
        </div>
      )}
      {project.id === 'mnp' && <div className="mnp-brand"><strong>M&P</strong><span>Moving what matters.</span></div>}
      <span className="project-open"><ArrowUpRight size={24} /></span>
    </div>
  )
}

export default function ProjectCard({ project, index }) {
  return (
    <Reveal className="project-card">
      <Link to={`/projects/${project.id}`} aria-label={`Explore ${project.name}`}>
        <ProjectVisual project={project} />
        <div className="project-caption">
          <div>
            <span className="eyebrow">{String(index + 1).padStart(2, '0')} / {project.type}</span>
            <h3>{project.name}<ArrowUpRight size={25} /></h3>
          </div>
          <span className="project-tagline">{project.tagline}</span>
        </div>
      </Link>
    </Reveal>
  )
}
