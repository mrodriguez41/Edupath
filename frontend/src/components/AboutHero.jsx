import { Link } from 'react-router-dom'

export default function AboutHero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-content">
          <span className="badge">Asociación Civil</span>
          <h1 id="hero-title" className="hero-title">
            Prepararnos para ingresar,<br />
            <span className="hero-highlight">incluir para transformar</span>
          </h1>
          <p className="hero-description">
            Somos una asociación civil comprometida con el desarrollo educativo y la inclusión social,
            enfocada en generar oportunidades de aprendizaje para todas las personas, especialmente
            quienes enfrentan barreras educativas o de accesibilidad.
          </p>
          <p className="hero-focus">
            Ofrecemos cursos en video de <strong>Cálculo y Física</strong> abiertos al público general y
            aspirantes a educación superior, con especialización en accesibilidad para{' '}
            <strong>personas con discapacidad auditiva</strong> mediante la integración de{' '}
            <strong>Lengua de Señas Mexicana (LSM)</strong> y materiales visuales adaptados.
          </p>
          <div className="hero-actions">
            <Link to="/main" className="btn btn-primary btn-lg">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                <line x1="12" y1="22.08" x2="12" y2="12" />
              </svg>
              Entrar a la Plataforma
            </Link>
            <a href="#proposito" className="btn btn-outline btn-lg">
              Conocer nuestro propósito
            </a>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-image-wrapper" aria-hidden="true">
            <img
              src="https://res.cloudinary.com/demo/image/upload/v1/edupath/hero-image.jpg"
              alt=""
              className="hero-img"
              loading="eager"
            />
            <div className="hero-image-overlay" />
          </div>
        </div>
      </div>
    </section>
  )
}