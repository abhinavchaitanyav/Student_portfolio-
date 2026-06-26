import { createContext, useContext, useMemo, useState } from 'react'
import { projects as initialProjects } from '../data/projects'
import { useLocalStorage } from '../hooks/useLocalStorage'

const ProjectsContext = createContext(null)

// This context demonstrates "lifted state": the list of projects and the
// set of bookmarked project ids both need to be read and written from
// multiple, unrelated parts of the tree (Home, Projects, Project detail,
// and the admin Dashboard). Rather than passing callbacks down through
// many layers of props, that shared state lives here once and any
// component can read or update it via useProjects().
export function ProjectsProvider({ children }) {
  // Source-of-truth list. Kept in plain useState because the admin
  // dashboard can flip a project's "featured" flag at runtime.
  const [projects, setProjects] = useState(initialProjects)

  // Bookmarks are saved per-browser using localStorage so a visitor's
  // shortlist survives a page refresh.
  const [bookmarkIds, setBookmarkIds] = useLocalStorage('portfolio-bookmarks', [])

  function toggleFeatured(id) {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, featured: !p.featured } : p))
    )
  }

  function toggleBookmark(id) {
    setBookmarkIds((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    )
  }

  // --- Derived state -------------------------------------------------
  // None of the values below are stored in their own useState. They are
  // *computed* from `projects` / `bookmarkIds` on every render (memoised
  // so the work only re-runs when the inputs actually change). This is
  // the "derived state" half of the state-management requirement —
  // storing these separately would risk them drifting out of sync.
  const featuredProjects = useMemo(
    () => projects.filter((p) => p.featured),
    [projects]
  )

  const categories = useMemo(
    () => ['All', ...new Set(projects.map((p) => p.category))],
    [projects]
  )

  const bookmarkedProjects = useMemo(
    () => projects.filter((p) => bookmarkIds.includes(p.id)),
    [projects, bookmarkIds]
  )

  const value = {
    projects,
    categories,
    featuredProjects,
    bookmarkIds,
    bookmarkedProjects,
    toggleFeatured,
    toggleBookmark,
  }

  return <ProjectsContext.Provider value={value}>{children}</ProjectsContext.Provider>
}

export function useProjects() {
  const ctx = useContext(ProjectsContext)
  if (!ctx) throw new Error('useProjects must be used within a ProjectsProvider')
  return ctx
}
