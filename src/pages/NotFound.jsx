import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="page">
      <div className="empty-state fade-in" style={{ textAlign: 'center', marginTop: '3rem' }}>
        <h1 className="page-title">404</h1>
        <p>This page doesn't exist — maybe a typo in the URL?</p>
        <Link to="/" className="btn btn-primary">
          Back home
        </Link>
      </div>
    </div>
  )
}
