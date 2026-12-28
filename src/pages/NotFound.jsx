import { Link } from 'react-router-dom'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'

export default function NotFound() {
  useDocumentTitle('Page not found')

  return (
    <div className="container section" style={{ textAlign: 'center' }}>
      <span className="eyebrow" style={{ justifyContent: 'center' }}>
        Error 404
      </span>
      <h1 style={{ fontSize: 'clamp(3rem, 9vw, 6rem)', margin: '18px 0 10px' }}>Off the map</h1>
      <p style={{ color: 'var(--muted)', maxWidth: '44ch', margin: '0 auto 30px' }}>
        This page does not exist. The twelve destinations that do are one click away.
      </p>
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link to="/" className="btn btn--primary">
          Back home
        </Link>
        <Link to="/explore" className="btn btn--ghost">
          Explore destinations
        </Link>
      </div>
    </div>
  )
}
