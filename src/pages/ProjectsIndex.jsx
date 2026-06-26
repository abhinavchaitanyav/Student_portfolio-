import { useState, useEffect } from 'react'
import ProjectsContainer from '../components/ProjectsContainer'

// Index route for /projects. Simulates a brief "loading" state with
// useEffect + a timer, the way a real fetch would, before handing off
// to ProjectsContainer (the container/presenter pair lives there).
export default function ProjectsIndex() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 350)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return (
      <div className="loading-state" role="status">
        <span className="spinner" aria-hidden="true" />
        Loading projects...
      </div>
    )
  }

  return <ProjectsContainer />
}
