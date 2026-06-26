export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p>
          <span className="logo-bracket">{'<'}</span>
          Designed &amp; built by Abhinav Chaitanya Vasam
          <span className="logo-bracket">{' />'}</span>
        </p>
        <p className="footer-meta">
          React · Vite · {year} — deployed on Netlify / Vercel
        </p>
      </div>
    </footer>
  )
}
