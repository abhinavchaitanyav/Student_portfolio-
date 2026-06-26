import { NavLink, Outlet } from 'react-router-dom'

// Parent route for /projects. Renders a small shared header and an
// <Outlet /> for the nested routes:
//   /projects        -> index route (ProjectsIndex)
//   /projects/:id    -> dynamic nested route (ProjectDetail)
export default function ProjectsLayout() {
  return (
    <div className="page">
      <section className="section">
        <div className="section-heading">
          <h1 className="page-title">Projects</h1>
          <NavLink to="/projects" end className="link-arrow">
            ← All projects
          </NavLink>
        </div>
        <p className="page-intro">
          A mix of coursework and self-driven builds. Use search or the
          category filters to narrow things down, or open a project for the
          full write-up.
        </p>
      </section>
      <Outlet />
    </div>
  )
}
