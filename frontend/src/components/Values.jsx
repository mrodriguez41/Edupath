const values = [
  {
    id: 'inclusion',
    title: 'Inclusión',
    description: 'Promovemos la participación de todas las personas sin excepción, creando espacios donde la diversidad es valorada y celebrada.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    id: 'igualdad',
    title: 'Igualdad',
    description: 'Defendemos las mismas oportunidades para todos, trabajando activamente para eliminar barreras sistémicas y brechas educativas.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <line x1="5" y1="12" x2="19" y2="12" />
        <line x1="5" y1="6" x2="19" y2="6" />
        <line x1="5" y1="18" x2="19" y2="18" />
      </svg>
    ),
  },
  {
    id: 'empatia',
    title: 'Empatía',
    description: 'Comprendemos y respetamos las necesidades individuales, escuchando activamente a nuestra comunidad para diseñar soluciones reales.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5" />
        <line x1="12" y1="17" x2="12" y2="22" />
        <line x1="8" y1="21" x2="16" y2="21" />
      </svg>
    ),
  },
  {
    id: 'responsabilidad',
    title: 'Responsabilidad',
    description: 'Actuamos con compromiso y honestidad en cada proyecto, rendiendo cuentas y asegurando la transparencia en nuestra gestión.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    id: 'solidaridad',
    title: 'Solidaridad',
    description: 'Trabajamos por el bienestar de la comunidad, construyendo redes de apoyo que fortalezcan el tejido social y educativo.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
    ),
  },
  {
    id: 'innovacion',
    title: 'Innovación',
    description: 'Buscamos nuevas formas de mejorar el aprendizaje, integrando tecnología y metodologías inclusivas para transformar la educación.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <polygon points="23 7 16 12 23 17 23 7" />
        <rect x="1" y="5" width="15" height="14" rx="2" />
      </svg>
    ),
  },
]

export default function Values() {
  return (
    <section id="valores" className="section values" aria-labelledby="values-title">
      <div className="container">
        <header className="section-header">
          <h2 id="values-title">Nuestros Valores</h2>
          <p>Principios fundamentales que definen nuestra cultura y guían nuestro trabajo diario</p>
          <div className="divider" />
        </header>
        <div className="grid grid-3 values-grid">
          {values.map((value, index) => (
            <article
              key={value.id}
              className="card value-card"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="icon-wrapper" aria-hidden="true">
                {value.icon}
              </div>
              <h3 className="value-title">{value.title}</h3>
              <p className="value-description">{value.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}