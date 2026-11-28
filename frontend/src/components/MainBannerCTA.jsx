import { Link } from 'react-router-dom'

export default function MainBannerCTA() {
  return (
    <section className="section main-cta" aria-labelledby="cta-title">
      <div className="container">
        <div className="cta-card">
          <div className="cta-content">
            <span className="badge cta-badge">Plataforma Principal</span>
            <h2 id="cta-title">Explora nuestros cursos en video</h2>
            <p className="cta-description">
              Accede a contenido educativo de alta calidad en Cálculo y Física, diseñado con
              accesibilidad universal: interpretación en LSM, subtítulos, materiales visuales
              adaptados y navegación inclusiva.
            </p>
            <Link to="/main" className="btn btn-primary btn-lg cta-button">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                <line x1="12" y1="22.08" x2="12" y2="12" />
              </svg>
              Entrar a Main y comenzar a aprender
            </Link>
          </div>
          <div className="cta-visual" aria-hidden="true">
            <div className="cta-placeholder">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="cta-icon">
                <polygon points="23 7 16 12 23 17 23 7" />
                <rect x="1" y="5" width="15" height="14" rx="2" />
                <path d="M16 9l5 5-5 5" />
              </svg>
              <p>Vista previa de la plataforma</p>
              <span className="cta-placeholder-note">Los videos se cargarán desde Cloudinary</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}