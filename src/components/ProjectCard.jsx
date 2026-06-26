import { Link } from 'react-router-dom'

// --- Presenter component -------------------------------------------
// ProjectCard knows nothing about context, routing logic or where its
// data comes from — it only renders the props it's given and reports
// user actions (bookmark clicks) back up via a callback. This keeps it
// trivial to reuse and to unit test in isolation.
export default function ProjectCard({ project, isBookmarked, onToggleBookmark }) {
  return (
    <article className="project-card fade-in-up">
      <div className="project-cover" style={{ background: project.cover }}>
        {project.featured && <span className="badge badge-featured">Featured</span>}
        <button
          type="button"
          className={`bookmark-btn ${isBookmarked ? 'is-active' : ''}`}
          onClick={() => onToggleBookmark(project.id)}
          aria-pressed={isBookmarked}
          aria-label={isBookmarked ? 'Remove bookmark' : 'Add bookmark'}
          title={isBookmarked ? 'Remove bookmark' : 'Bookmark this project'}
        >
          {isBookmarked ? '★' : '☆'}
        </button>
      </div>

      <div className="project-card-body">
        <div className="project-card-meta">
          <span className="chip">{project.category}</span>
          <span className="project-year">{project.year}</span>
        </div>
        <h3>{project.title}</h3>
        <p className="project-tagline">{project.tagline}</p>
        <ul className="tech-list">
          {project.tech.slice(0, 4).map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        <Link to={`/projects/${project.id}`} className="btn btn-ghost project-link">
          View details →
        </Link>
      </div>
    </article>
  )
}
