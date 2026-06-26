import { useState } from 'react'
import { useNavigate, useLocation, Navigate } from 'react-router-dom'
import { useAuth, DEMO_CREDENTIALS } from '../context/AuthContext'

export default function Login() {
  const { isAuthenticated, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  function handleSubmit(e) {
    e.preventDefault()
    const ok = login(username.trim(), password)
    if (ok) {
      const redirectTo = location.state?.from?.pathname || '/dashboard'
      navigate(redirectTo, { replace: true })
    } else {
      setError('Incorrect username or password.')
    }
  }

  return (
    <div className="page">
      <section className="section section-narrow">
        <h1 className="page-title fade-in-up">Admin login</h1>
        <p className="page-intro fade-in-up">
          This protects <code>/dashboard</code>, a small demo admin area for
          managing which projects are "featured". It's local-only — nothing
          is sent to a server.
        </p>

        <form className="contact-form fade-in-up" onSubmit={handleSubmit} noValidate>
          <div className="form-field">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              className="input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
            />
          </div>
          <div className="form-field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              className="input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>
          {error && <p className="field-error" role="alert">{error}</p>}
          <button type="submit" className="btn btn-primary">
            Log in
          </button>
          <p className="form-hint">
            Demo credentials — username: <code>{DEMO_CREDENTIALS.username}</code>,
            password: <code>{DEMO_CREDENTIALS.password}</code>
          </p>
        </form>
      </section>
    </div>
  )
}
