const items = [
  {
    id: 'proposito',
    title: 'Nuestro Propósito',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    description:
      'Promover la igualdad de oportunidades, impulsar la educación inclusiva, reducir las barreras de aprendizaje y contribuir al desarrollo de nuestra comunidad.',
  },
  {
    id: 'mision',
    title: 'Misión',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
    description:
      'Promover la igualdad de oportunidades, la inclusión y la accesibilidad mediante iniciativas que contribuyan al crecimiento de las personas, actuando con responsabilidad, empatía y compromiso social para generar un impacto positivo y duradero.',
  },
  {
    id: 'vision',
    title: 'Visión',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
    description:
      'Consolidarnos como una asociación civil reconocida a nivel regional por nuestro compromiso con la inclusión, la responsabilidad social y el desarrollo educativo, distinguiéndonos por ser una organización innovadora y accesible.',
  },
]

export default function MissionVision() {
  return (
    <section id="mision-vision" className="section mission-vision" aria-labelledby="mv-title">
      <div className="container">
        <header className="section-header">
          <h2 id="mv-title">Propósito, Misión y Visión</h2>
          <p>Los pilares que guían cada una de nuestras acciones y decisiones como organización</p>
          <div className="divider" />
        </header>
        <div className="grid grid-3 mv-grid">
          {items.map((item, index) => (
            <article
              key={item.id}
              id={item.id}
              className="card mv-card"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="icon-wrapper" aria-hidden="true">
                {item.icon}
              </div>
              <h3 className="mv-card-title">{item.title}</h3>
              <p className="mv-card-text">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}