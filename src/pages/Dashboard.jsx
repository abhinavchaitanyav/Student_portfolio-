import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useProjects } from '../context/ProjectsContext'
import { useLocalStorage } from '../hooks/useLocalStorage'

export default function Dashboard() {
  const { logout } = useAuth()
  const { projects, toggleFeatured } = useProjects()
  const navigate = useNavigate()

  // --- Another uncontrolled input (useRef) ---------------------------
  // The "admin note" textarea is uncontrolled: React doesn't track its
  // value on every keystroke. We only read `noteRef.current.value` when
  // the admin explicitly clicks "Save note".
  const noteRef = useRef(null)
  const [savedNote, setSavedNote] = useLocalStorage('portfolio-admin-note', '')
  const [savedFlash, setSavedFlash] = useState(false)

  function handleSaveNote() {
    setSavedNote(noteRef.current.value)
    setSavedFlash(true)
    setTimeout(() => setSavedFlash(false), 1500)
  }

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <div className="page">
      <section className="section">
        <div className="section-heading">
          <h1 className="page-title">Dashboard</h1>
          <button type="button" className="btn btn-ghost" onClick={handleLogout}>
            Log out
          </button>
        </div>
        <p className="page-intro">
          A small protected area. Toggle which projects are marked
          "Featured" — the change is shared via context, so the Home and
          Projects pages update immediately.
        </p>

        <div className="dashboard-table">
          {projects.map((project) => (
            <div className="dashboard-row" key={project.id}>
              <div>
                <strong>{project.title}</strong>
                <span className="project-year"> · {project.category}</span>
              </div>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={project.featured}
                  onChange={() => toggleFeatured(project.id)}
                />
                <span className="switch-track">
                  <span className="switch-thumb" />
                </span>
                <span className="switch-label">
                  {project.featured ? 'Featured' : 'Hidden'}
                </span>
              </label>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Admin note</h2>
        <p className="page-intro">
          A plain, uncontrolled textarea — its value lives in the DOM, not in
          React state, until you click save.
        </p>
        <textarea
          ref={noteRef}
          className="input"
          rows={4}
          defaultValue={savedNote}
          placeholder="Jot down a private note (saved to this browser only)..."
        />
        <button type="button" className="btn btn-primary" onClick={handleSaveNote} style={{ marginTop: '0.75rem' }}>
          Save note
        </button>
        {savedFlash && <span className="form-success" style={{ marginLeft: '0.75rem' }}>Saved!</span>}
      </section>
    </div>
  )
}
