import { useMemo, useState } from 'react'
import { useProjects } from '../context/ProjectsContext'
import ProjectCard from './ProjectCard'

// --- Container component --------------------------------------------
// ProjectsContainer is the "smart" half of the container/presenter pair:
// it owns the search & filter UI state, talks to ProjectsContext for the
// shared project list and bookmarks, derives the filtered list, and
// hands plain data + callbacks down to the dumb ProjectCard components.
//
// The search term and category filter are *colocated* here rather than
// lifted to context — no other part of the app needs to know what a
// visitor is currently searching for, so keeping it local avoids an
// unnecessary global state.
export default function ProjectsContainer() {
  const { projects, categories, bookmarkIds, toggleBookmark } = useProjects()

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  // Derived state: recomputed from `projects`, `search` and `category`
  // whenever any of them change — never stored separately.
  const filteredProjects = useMemo(() => {
    const term = search.trim().toLowerCase()
    return projects.filter((p) => {
      const matchesCategory = category === 'All' || p.category === category
      const matchesSearch =
        term === '' ||
        p.title.toLowerCase().includes(term) ||
        p.tagline.toLowerCase().includes(term) ||
        p.tech.some((t) => t.toLowerCase().includes(term))
      return matchesCategory && matchesSearch
    })
  }, [projects, search, category])

  return (
    <div>
      <div className="project-filters">
        <input
          type="search"
          className="input"
          placeholder="Search projects, tech, keywords..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search projects"
        />
        <div className="filter-chips" role="group" aria-label="Filter by category">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              className={`chip chip-button ${category === c ? 'is-active' : ''}`}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <p className="results-count">
        {filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''} found
      </p>

      {filteredProjects.length === 0 ? (
        <div className="empty-state fade-in">
          <p>No projects match "{search}". Try a different search or filter.</p>
        </div>
      ) : (
        <div className="project-grid">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              isBookmarked={bookmarkIds.includes(project.id)}
              onToggleBookmark={toggleBookmark}
            />
          ))}
        </div>
      )}
    </div>
  )
}
