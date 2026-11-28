import { Link } from 'react-router-dom'

const calculusCourses = [
  { id: 1, title: 'Introducción al Cálculo', description: 'Conceptos fundamentales: límites, continuidad y la noción de derivada.', duration: '45 min', level: 'Básico', thumbnail: 'https://res.cloudinary.com/demo/video/upload/v1/edupath/calculus/intro-calculus.jpg' },
  { id: 2, title: '¿Qué son las Derivadas?', description: 'Definición, interpretación geométrica, reglas de derivación y aplicaciones.', duration: '52 min', level: 'Intermedio', thumbnail: 'https://res.cloudinary.com/demo/video/upload/v1/edupath/calculus/derivatives.jpg' },
]

const physicsCourses = [
  { id: 1, title: 'Movimiento Rectilíneo Uniformemente Acelerado (MRUA)', description: 'Ecuaciones del movimiento, gráficas velocidad-tiempo y resolución de problemas.', duration: '38 min', level: 'Básico', thumbnail: 'https://res.cloudinary.com/demo/video/upload/v1/edupath/physics/mrua.jpg' },
  { id: 2, title: 'Caída Libre', description: 'Leyes de la caída libre, aceleración gravitacional y aplicaciones prácticas.', duration: '41 min', level: 'Básico', thumbnail: 'https://res.cloudinary.com/demo/video/upload/v1/edupath/physics/free-fall.jpg' },
  { id: 3, title: 'Tiro Parabólico', description: 'Movimiento en dos dimensiones, componentes del movimiento y alcance máximo.', duration: '55 min', level: 'Intermedio', thumbnail: 'https://res.cloudinary.com/demo/video/upload/v1/edupath/physics/projectile.jpg' },
]

function CourseCard({ course, area }) {
  return (
    <article className="course-card card" aria-labelledby={`course-${area}-${course.id}`}>
      <div className="course-thumbnail" aria-hidden="true">
        <img
          src={course.thumbnail}
          alt=""
          loading="lazy"
          className="course-img"
        />
        <div className="course-play-overlay">
          <button className="play-button" aria-label={`Reproducir ${course.title}`}>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
        </div>
        <span className="course-duration">{course.duration}</span>
      </div>
      <div className="course-info">
        <span className="course-area">{area}</span>
        <h3 id={`course-${area}-${course.id}`} className="course-title">{course.title}</h3>
        <p className="course-description">{course.description}</p>
        <div className="course-meta">
          <span className="course-level">{course.level}</span>
          <span className="course-accessibility" aria-label="Accesible con LSM y subtítulos">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M12 1a3 3 0 0 0-3 3v3a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
              <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
              <line x1="12" y1="19" x2="12" y2="22" />
            </svg>
            LSM + CC
          </span>
        </div>
      </div>
    </article>
  )
}

export default function MainPlaceholder() {
  return (
    <div className="main-page">
      <a href="#main-content" className="skip-link">Saltar al contenido principal</a>

      <header className="main-header" role="banner">
        <div className="container main-header-inner">
          <Link to="/" className="main-logo" aria-label="EduPath - Volver a Sobre Nosotros">
            <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" focusable="false">
              <rect width="48" height="48" rx="12" fill="currentColor" />
              <path d="M14 24L21 31L34 17" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>EduPath</span>
          </Link>
          <nav className="main-nav" role="navigation" aria-label="Navegación de la plataforma">
            <ul>
              <li><a href="#calculo" className="nav-link active">Cálculo</a></li>
              <li><a href="#fisica" className="nav-link">Física</a></li>
              <li><a href="#accesibilidad" className="nav-link">Accesibilidad</a></li>
            </ul>
          </nav>
          <Link to="/" className="btn btn-secondary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Volver a Sobre Nosotros
          </Link>
        </div>
      </header>

      <main id="main-content" className="main-content" role="main">
        <section className="main-hero" aria-labelledby="main-title">
          <div className="container">
            <header className="main-hero-header">
              <h1 id="main-title">Plataforma de Cursos EduPath</h1>
              <p className="main-hero-description">
                Accede a nuestros cursos en video de <strong>Cálculo y Física</strong> con accesibilidad universal:
                interpretación en <strong>Lengua de Señas Mexicana (LSM)</strong>, subtítulos cerrados y materiales visuales adaptados.
              </p>
            </header>
            <div className="main-stats" aria-label="Estadísticas de la plataforma">
              <div className="stat">
                <span className="stat-number">{calculusCourses.length + physicsCourses.length}</span>
                <span className="stat-label">Cursos disponibles</span>
              </div>
              <div className="stat">
                <span className="stat-number">{calculusCourses.reduce((a, c) => a + parseInt(c.duration), 0) + physicsCourses.reduce((a, c) => a + parseInt(c.duration), 0)}</span>
                <span className="stat-label">Minutos de contenido</span>
              </div>
              <div className="stat">
                <span className="stat-number">2</span>
                <span className="stat-label">Áreas de conocimiento</span>
              </div>
              <div className="stat">
                <span className="stat-number">100%</span>
                <span className="stat-label">Accesibles LSM</span>
              </div>
            </div>
          </div>
        </section>

        <section id="calculo" className="main-section" aria-labelledby="calculo-title">
          <div className="container">
            <header className="section-header">
              <h2 id="calculo-title">Cálculo</h2>
              <p>Fundamentos y aplicaciones del cálculo diferencial e integral</p>
              <div className="divider" />
            </header>
            <div className="grid grid-2 course-grid">
              {calculusCourses.map((course) => (
                <CourseCard key={course.id} course={course} area="Cálculo" />
              ))}
            </div>
          </div>
        </section>

        <section id="fisica" className="main-section" aria-labelledby="fisica-title">
          <div className="container">
            <header className="section-header">
              <h2 id="fisica-title">Física</h2>
              <p>Mecánica clásica: movimiento, fuerzas y energía</p>
              <div className="divider" />
            </header>
            <div className="grid grid-2 course-grid">
              {physicsCourses.map((course) => (
                <CourseCard key={course.id} course={course} area="Física" />
              ))}
            </div>
          </div>
        </section>

        <section id="accesibilidad" className="main-section accessibility-section" aria-labelledby="access-title">
          <div className="container">
            <header className="section-header">
              <h2 id="access-title">Compromiso de Accesibilidad</h2>
              <p>Cada curso está diseñado bajo los principios del Diseño Universal de Aprendizaje (DUA)</p>
              <div className="divider" />
            </header>
            <div className="grid grid-4 access-grid">
              <article className="card access-card">
                <div className="icon-wrapper" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 1a3 3 0 0 0-3 3v3a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" /><path d="M19 10v2a7 7 0 0 1-14 0v-2" /><line x1="12" y1="19" x2="12" y2="22" /></svg>
                </div>
                <h3>Lengua de Señas Mexicana</h3>
                <p>Intérprete certificado en LSM en todos los videos, visible en esquina inferior derecha.</p>
              </article>
              <article className="card access-card">
                <div className="icon-wrapper" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M6 12h12M6 8h12M6 16h12" /></svg>
                </div>
                <h3>Subtítulos Cerrados (CC)</h3>
                <p>Subtítulos sincronizados en español, activables/desactivables, con identificación de hablantes.</p>
              </article>
              <article className="card access-card">
                <div className="icon-wrapper" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
                </div>
                <h3>Materiales Visuales Adaptados</h3>
                <p>Diagramas de alto contraste, tipografía legible, animaciones pausables y descripciones de imágenes.</p>
              </article>
              <article className="card access-card">
                <div className="icon-wrapper" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /></svg>
                </div>
                <h3>Navegación por Teclado</h3>
                <p>Control total del reproductor sin ratón: play/pausa, velocidad, subtítulos, pantalla completa.</p>
              </article>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer" role="contentinfo">
        <div className="container">
          <p className="copyright">&copy; {new Date().getFullYear()} EduPath A.C. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  )
}