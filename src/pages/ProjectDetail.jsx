import { Link, useParams } from 'react-router-dom'
import { useProjects } from '../context/ProjectsContext'

export default function ProjectDetail() {
  const { id } = useParams()
  const { projects, bookmarkIds, toggleBookmark } = useProjects()

  const project = projects.find((p) => p.id === id)

  if (!project) {
    return (
      <div className="empty-state fade-in">
        <h2>Project not found</h2>
        <p>There's no project with id "{id}".</p>
        <Link to="/projects" className="btn btn-primary">
          Back to projects
        </Link>
      </div>
    )
  }

  const isBookmarked = bookmarkIds.includes(project.id)

  return (
    <article className="project-detail fade-in-up">
      <div className="project-detail-cover" style={{ background: project.cover }} />

      <div className="project-detail-header">
        <div>
          <span className="chip">{project.category}</span>
          <h2>{project.title}</h2>
          <p className="project-tagline">{project.tagline}</p>
        </div>
        <button
          type="button"
          className={`btn btn-ghost ${isBookmarked ? 'is-active' : ''}`}
          onClick={() => toggleBookmark(project.id)}
        >
          {isBookmarked ? '★ Bookmarked' : '☆ Bookmark'}
        </button>
      </div>

      <p className="project-description">{project.description}</p>

      <h3>Highlights</h3>
      <ul className="project-highlights">
        {project.details.map((detail) => (
          <li key={detail}>{detail}</li>
        ))}
      </ul>

      <h3>Tech stack</h3>
      <ul className="tech-list">
        {project.tech.map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>

      <div className="project-detail-links">
        {project.links.live !== '#' && (
          <a className="btn btn-primary" href={project.links.live} target="_blank" rel="noreferrer">
            Visit live site ↗
          </a>
        )}
        <a className="btn btn-ghost" href={project.links.repo} target="_blank" rel="noreferrer">
          View code ↗
        </a>
        <Link to="/projects" className="link-arrow">
          ← Back to all projects
        </Link>
      </div>
    </article>
  )
}
