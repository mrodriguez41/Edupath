const objectives = [
  {
    id: 'cursos',
    title: 'Cursos en video accesibles de Cálculo y Física',
    description:
      'Desarrollamos contenido educativo de alta calidad en Cálculo y Física, abierto al público general y aspirantes a educación superior. Todos nuestros videos integran interpretación en Lengua de Señas Mexicana (LSM), subtítulos cerrados y materiales visuales adaptados para garantizar la accesibilidad universal.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <polygon points="23 7 16 12 23 17 23 7" />
        <rect x="1" y="5" width="15" height="14" rx="2" />
      </svg>
    ),
    highlight: 'Enfoque LSM + Apoyo visual',
  },
  {
    id: 'materiales',
    title: 'Creación y adaptación de materiales educativos inclusivos',
    description:
      'Diseñamos y adaptamos guías de estudio, infografías, simulaciones interactivas y bancos de ejercicios con enfoque en accesibilidad. Priorizamos el lenguaje claro, contraste alto, navegación por teclado y compatibilidad con lectores de pantalla.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
    highlight: 'Diseño universal de aprendizaje',
  },
  {
    id: 'capacitacion',
    title: 'Capacitación en estrategias de enseñanza inclusiva',
    description:
      'Ofrecemos talleres y formaciones para docentes, instituciones y organizaciones sobre pedagogía inclusiva, sensibilización hacia la discapacidad auditiva, y uso de tecnologías asistivas en el aula.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    highlight: 'Sensibilización y diversidad',
  },
  {
    id: 'alianzas',
    title: 'Alianzas institucionales para ampliar el impacto',
    description:
      'Construimos redes de colaboración con universidades, gobiernos, ONGs y sector privado para escalar nuestras iniciativas, reducir barreras educativas y llegar a más comunidades vulnerables.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    highlight: 'Red de impacto social',
  },
]

export default function Objectives() {
  return (
    <section id="enfoque" className="section objectives" aria-labelledby="objectives-title">
      <div className="container">
        <header className="section-header">
          <h2 id="objectives-title">Líneas de Acción</h2>
          <p>Cuatro ejes estratégicos que materializan nuestro compromiso con la educación inclusiva y accesible</p>
          <div className="divider" />
        </header>
        <div className="grid grid-2 objectives-grid">
          {objectives.map((objective, index) => (
            <article
              key={objective.id}
              className="card objective-card"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="icon-wrapper" aria-hidden="true">
                {objective.icon}
              </div>
              <span className="badge objective-badge">{objective.highlight}</span>
              <h3 className="objective-title">{objective.title}</h3>
              <p className="objective-description">{objective.description}</p>
            </article>
          ))}
        </div>
        <div className="objectives-note">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="note-icon" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 16v-4" />
            <path d="M12 8h.01" />
          </svg>
          <p>
            <strong>Compromiso central:</strong> Todas nuestras líneas de acción tienen como eje transversal la{' '}
            <strong>accesibilidad para personas con discapacidad auditiva</strong>, integrando LSM, subtítulos,
            materiales visuales y tecnologías asistivas en cada recurso que creamos.
          </p>
        </div>
      </div>
    </section>
  )
}