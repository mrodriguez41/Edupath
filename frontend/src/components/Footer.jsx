import { Link } from 'react-router-dom'

const footerLinks = {
  navegacion: [
    { label: 'Inicio', href: '/' },
    { label: 'Propósito', href: '#proposito' },
    { label: 'Misión y Visión', href: '#mision-vision' },
    { label: 'Valores', href: '#valores' },
    { label: 'Enfoque Educativo', href: '#enfoque' },
  ],
  recursos: [
    { label: 'Cursos de Cálculo', href: '/main#calculo' },
    { label: 'Cursos de Física', href: '/main#fisica' },
    { label: 'Materiales LSM', href: '/main#lsm' },
    { label: 'Accesibilidad', href: '/main#accesibilidad' },
  ],
  institucion: [
    { label: 'Quiénes somos', href: '#' },
    { label: 'Alianzas', href: '#' },
    { label: 'Transparencia', href: '#' },
    { label: 'Contacto', href: '#' },
  ],
}

const socialLinks = [
  { name: 'Facebook', href: 'https://facebook.com/edupath', icon: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
  )},
  { name: 'Twitter', href: 'https://twitter.com/edupath', icon: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" /></svg>
  )},
  { name: 'Instagram', href: 'https://instagram.com/edupath', icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
  )},
  { name: 'YouTube', href: 'https://youtube.com/@edupath', icon: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>
  )},
  { name: 'LinkedIn', href: 'https://linkedin.com/company/edupath', icon: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" /></svg>
  )},
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo" aria-label="EduPath - Inicio">
              <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" focusable="false">
                <rect width="48" height="48" rx="12" fill="currentColor" />
                <path d="M14 24L21 31L34 17" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>EduPath</span>
            </Link>
            <p className="footer-tagline">Prepararnos para ingresar, incluir para transformar</p>
            <p className="footer-description">
              Asociación civil comprometida con el desarrollo educativo y la inclusión social.
              Cursos accesibles de Cálculo y Física con Lengua de Señas Mexicana (LSM).
            </p>
            <div className="footer-social" role="list" aria-label="Redes sociales">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  role="listitem"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <nav className="footer-nav" aria-label="Navegación rápida">
            <h4>Navegación</h4>
            <ul>
              {footerLinks.navegacion.map((link) => (
                <li key={link.label}>
                  <Link to={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-nav" aria-label="Recursos educativos">
            <h4>Recursos Educativos</h4>
            <ul>
              {footerLinks.recursos.map((link) => (
                <li key={link.label}>
                  <Link to={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-nav" aria-label="Institución">
            <h4>Institución</h4>
            <ul>
              {footerLinks.institucion.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="footer-cta">
          <Link to="/main" className="btn btn-primary btn-lg">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
              <line x1="12" y1="22.08" x2="12" y2="12" />
            </svg>
            Ir a la Plataforma de Cursos (Main)
          </Link>
        </div>

        <div className="footer-bottom">
          <p className="copyright">
            &copy; {currentYear} EduPath A.C. Todos los derechos reservados.
          </p>
          <p className="legal">
            Asociación Civil · Desarrollo educativo e inclusión social
          </p>
        </div>
      </div>
    </footer>
  )
}