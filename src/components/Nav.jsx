import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Nav.css'

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)
  const toggleMenu = () => setMenuOpen(!menuOpen)

  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <Link to="/" onClick={closeMenu}>🧠 Psico Calls</Link>
        </div>
        <button className="hamburger" onClick={toggleMenu} aria-label="Toggle menu">
          <span className={`hamburger-line ${menuOpen ? 'open' : ''}`}></span>
          <span className={`hamburger-line ${menuOpen ? 'open' : ''}`}></span>
          <span className={`hamburger-line ${menuOpen ? 'open' : ''}`}></span>
        </button>
        <nav className={`navbar-menu ${menuOpen ? 'open' : ''}`}>
          <Link to="/" className="nav-link" onClick={closeMenu}>Inicio</Link>
          <Link to="/book" className="nav-link" onClick={closeMenu}>Reservar</Link>
          <Link to="/dashboard" className="nav-link" onClick={closeMenu}>Dashboard</Link>
          <div className="nav-divider"></div>
          <Link to="/login" className="nav-link nav-link-btn" onClick={closeMenu}>Iniciar sesión</Link>
          <Link to="/register" className="nav-link nav-link-btn-primary" onClick={closeMenu}>Registro</Link>
        </nav>
      </div>
    </header>
  )
}
