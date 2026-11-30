import { Link, useLocation } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import { useAuth } from '../context/AuthContext'

const navLinks = [
  { href: '#proposito', label: 'Propósito' },
  { href: '#mision-vision', label: 'Misión y Visión' },
  { href: '#valores', label: 'Valores' },
  { href: '#enfoque', label: 'Enfoque' },
]

export default function Navbar() {
  const location = useLocation()
  const isOnMain = location.pathname === '/main'
  const isOnAdmin = location.pathname.startsWith('/admin') || location.pathname.startsWith('/mod') || location.pathname.startsWith('/gestion-videos')
  const { user, logout, isAdmin, isMod } = useAuth()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrollDirection, setScrollDirection] = useState('up')
  const [lastScrollY, setLastScrollY] = useState(0)
  const navbarRef = useRef(null)

  // No renderizar navbar en páginas de admin/mod (tienen su propio header)
  if (isOnAdmin) {
    return null
  }

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false)
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Hide/show navbar on scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setScrollDirection('down')
      } else if (currentScrollY < lastScrollY) {
        setScrollDirection('up')
      }
      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  const scrollToSection = (e, href) => {
    if (isOnMain) return
    e.preventDefault()
    const element = document.querySelector(href)
    if (element) {
      const headerOffset = 80
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
      const offsetPosition = elementPosition - headerOffset
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const handleLogout = () => {
    logout()
    setIsMenuOpen(false)
  }

  return (
    <header
      ref={navbarRef}
      className={`navbar ${scrollDirection === 'down' ? 'scrolled-down' : 'scrolled-up'}`}
      role="banner"
    >
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand" aria-label="EduPath - Inicio">
          <svg className="navbar-logo" viewBox="0 0 48 48" fill="none" aria-hidden="true" focusable="false">
            <rect width="48" height="48" rx="12" fill="currentColor" />
            <path d="M14 24L21 31L34 17" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="navbar-title">InfiniMath</span>
        </Link>

        <button
          className="navbar-toggle"
          aria-expanded={isMenuOpen}
          aria-controls="navbar-nav"
          aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          onClick={toggleMenu}
          aria-hidden="true"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            {isMenuOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M3 12h18M3 6h18M3 18h18" />
            )}
          </svg>
        </button>

        <nav id="navbar-nav" className={`navbar-nav ${isMenuOpen ? 'is-open' : ''}`} role="navigation" aria-label="Navegación principal">
          <ul className="navbar-list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="navbar-link"
                  onClick={(e) => scrollToSection(e, link.href)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            {isOnMain && (
              <li>
                <Link to="/" className="navbar-link" onClick={() => setIsMenuOpen(false)}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" style={{ marginRight: '8px' }}>
                    <path d="M19 12H5M12 19l-7-7 7-7" />
                  </svg>
                  Sobre Nosotros
                </Link>
              </li>
            )}
          </ul>
        </nav>

        <div className="navbar-actions">
          {isOnMain ? (
            <Link to="/" className="btn btn-secondary" style={{ display: 'none' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              Volver a Sobre Nosotros
            </Link>
          ) : user ? (
            <>
              {(isAdmin || isMod) && (
                <>
                  <Link to={isAdmin ? '/admin' : '/mod'} className="btn btn-outline">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                    {isAdmin ? 'Panel Admin' : 'Panel Moderación'}
                  </Link>
                  <Link to="/gestion-videos" className="btn btn-outline">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <polygon points="23 7 16 12 23 17 23 7" />
                      <rect x="1" y="5" width="15" height="14" rx="2" />
                      <path d="M16 9l5 5-5 5" />
                    </svg>
                    Gestión de Videos
                  </Link>
                </>
              )}
              <button className="btn btn-secondary" onClick={handleLogout}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
                Cerrar Sesión
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline">
                Iniciar Sesión
              </Link>
              <Link to="/register" className="btn btn-primary btn-lg">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="8.5" cy="7" r="4" />
                  <line x1="20" y1="8" x2="20" y2="14" />
                  <line x1="23" y1="11" x2="17" y2="11" />
                </svg>
                Regístrate
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}