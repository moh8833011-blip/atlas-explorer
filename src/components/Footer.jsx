import { Link } from 'react-router-dom'
import { Compass } from './Icons.jsx'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand" style={{ marginBottom: 14 }}>
              <span className="brand__mark">
                <Compass size={18} />
              </span>
              <span className="brand__name">atlas<span className="brand__dot">.</span></span>
            </Link>
            <p style={{ color: 'var(--muted)', fontSize: '0.9375rem', maxWidth: '34ch', marginTop: 14 }}>
              A travel discovery demo built with React and Vite. Photos come from Wikimedia Commons and ship with the
              project, so it works offline.
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li>
                <Link to="/explore">All destinations</Link>
              </li>
              <li>
                <Link to="/explore?category=Beach">Beach escapes</Link>
              </li>
              <li>
                <Link to="/explore?category=Mountains">Mountains</Link>
              </li>
              <li>
                <Link to="/explore?category=Culture">Culture</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Your trip</h4>
            <ul>
              <li>
                <Link to="/trip">Saved places</Link>
              </li>
              <li>
                <Link to="/plan">Plan a trip</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>About</h4>
            <ul>
              <li>Built by Mohamed Samy</li>
              <li>React · Vite · React Router</li>
              <li>Photos: Wikimedia Commons</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Atlas. A portfolio project, not a real booking service.</span>
          <span>Made for the web, with care.</span>
        </div>
      </div>
    </footer>
  )
}
