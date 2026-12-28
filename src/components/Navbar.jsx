import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Compass, Heart, Moon, Sun, Menu, Close } from './Icons.jsx'
import { useTheme } from '../context/ThemeContext.jsx'
import { useFavorites } from '../context/FavoritesContext.jsx'

const links = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Explore' },
  { to: '/trip', label: 'My trip' },
  { to: '/plan', label: 'Plan a trip' },
]

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const { count } = useFavorites()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <Link to="/" className="brand" aria-label="Atlas home">
            <span className="brand__mark">
              <Compass size={18} />
            </span>
            <span className="brand__name">atlas<span className="brand__dot">.</span></span>
          </Link>

          <nav className="nav" aria-label="Main">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <Link to="/trip" className="icon-btn" aria-label={`Saved destinations (${count})`}>
              <Heart size={18} filled={count > 0} />
              {count > 0 && <span className="icon-btn__badge">{count}</span>}
            </Link>
            <button
              type="button"
              className="icon-btn nav-toggle"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-label="Toggle menu"
            >
              {open ? <Close size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="drawer">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'} onClick={() => setOpen(false)}>
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </>
  )
}
