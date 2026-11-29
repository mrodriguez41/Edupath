import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'
import Navbar from '../components/Navbar'

export default function CoursesPage() {
  const { user, isAdmin, isMod } = useAuth()
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [categories, setCategories] = useState([])
  const [academicLevels, setAcademicLevels] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedLevel, setSelectedLevel] = useState('')

  useEffect(() => {
    loadMetadata()
    loadVideos()
  }, [])

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      loadVideos()
    }, 300)
    return () => clearTimeout(timeoutId)
  }, [selectedCategory, selectedLevel])

  const loadVideos = async () => {
    setLoading(true)
    setError('')
    try {
      const data = await api.getVideos(selectedCategory || null, selectedLevel || null)
      setVideos(data)
    } catch (err) {
      setError('Error al cargar los videos')
    } finally {
      setLoading(false)
    }
  }

  const loadMetadata = async () => {
    try {
      const data = await api.getVideoMetadata()
      setCategories(data.categories)
      setAcademicLevels(data.academic_levels)
    } catch (err) {
      console.error('Error loading metadata:', err)
    }
  }

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value)
  }

  const handleLevelChange = (e) => {
    setSelectedLevel(e.target.value)
  }

  const clearFilters = () => {
    setSelectedCategory('')
    setSelectedLevel('')
  }

  const getCategoryBadge = (category) => (
    <span className="badge badge-category">{category}</span>
  )

  const getLevelBadge = (level) => (
    <span className="badge badge-level">{level}</span>
  )

  return (
    <div className="courses-page">
      <Navbar />

      <main className="main-content">
        <section className="main-hero">
          <div className="container">
            <div className="main-hero-header">
              <h1>Catálogo de Cursos</h1>
              <p>Explora nuestra biblioteca de videos educativos organizados por categoría y nivel académico</p>
            </div>

            <div className="courses-filters">
              <div className="filters-header">
                <h3>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M3 3h18v18H3z" />
                    <path d="M7 7h10" />
                    <path d="M7 12h10" />
                    <path d="M7 17h10" />
                  </svg>
                  Filtros
                </h3>
                <span className="filters-count">
                  {videos.length} curso{videos.length !== 1 ? 's' : ''}
                </span>
              </div>

              <div className="filters-grid">
                <div className="filter-wrapper">
                  <label htmlFor="category-filter">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M11 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                      <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0" />
                      <path d="M16 17h.01" />
                    </svg>
                    Categoría
                  </label>
                  <select
                    id="category-filter"
                    value={selectedCategory}
                    onChange={handleCategoryChange}
                    className="filter-select"
                  >
                    <option value="">Todas las categorías</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div className="filter-wrapper">
                  <label htmlFor="level-filter">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5" />
                      <path d="M12 22V12" />
                      <path d="M22 19V9" />
                      <path d="M2 19V9" />
                      <path d="M7 22v-4" />
                      <path d="M17 22v-4" />
                    </svg>
                    Nivel Académico
                  </label>
                  <select
                    id="level-filter"
                    value={selectedLevel}
                    onChange={handleLevelChange}
                    className="filter-select"
                  >
                    <option value="">Todos los niveles</option>
                    {academicLevels.map((level) => (
                      <option key={level} value={level}>{level}</option>
                    ))}
                  </select>
                </div>

                <div className="filter-actions">
                  {(selectedCategory || selectedLevel) && (
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="btn-clear-filters"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                      Limpiar filtros
                    </button>
                  )}
                </div>
              </div>

              {(selectedCategory || selectedLevel) && (
                <div className="active-filters" role="status" aria-live="polite">
                  {selectedCategory && (
                    <span className="filter-chip">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M11 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                        <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0" />
                        <path d="M16 17h.01" />
                      </svg>
                      Categoría: {selectedCategory}
                      <button type="button" onClick={() => setSelectedCategory('')} aria-label="Quitar filtro de categoría">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </button>
                    </span>
                  )}
                  {selectedLevel && (
                    <span className="filter-chip">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5" />
                        <path d="M12 22V12" />
                        <path d="M22 19V9" />
                        <path d="M2 19V9" />
                        <path d="M7 22v-4" />
                        <path d="M17 22v-4" />
                      </svg>
                      Nivel: {selectedLevel}
                      <button type="button" onClick={() => setSelectedLevel('')} aria-label="Quitar filtro de nivel">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </button>
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="main-section">
          <div className="container">
            {error && (
              <div className="admin-error" role="alert" style={{ marginBottom: 'var(--spacing-6)' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <span>{error}</span>
              </div>
            )}

            {loading ? (
              <div className="courses-loading">
                <div className="spinner" style={{ width: '40px', height: '40px', borderWidth: '3px' }} />
                <p>Cargando videos...</p>
              </div>
            ) : videos.length === 0 ? (
              <div className="courses-empty">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="empty-icon" aria-hidden="true">
                  <polygon points="23 7 16 12 23 17 23 7" />
                  <rect x="1" y="5" width="15" height="14" rx="2" />
                  <path d="M16 9l5 5-5 5" />
                </svg>
                <h3>No hay videos disponibles</h3>
                <p>{(selectedCategory || selectedLevel) ? 'No se encontraron videos con los filtros seleccionados.' : 'Aún no se han subido videos a la plataforma.'}</p>
                {(selectedCategory || selectedLevel) && (
                  <button onClick={clearFilters} className="btn btn-primary">
                    Ver todos los videos
                  </button>
                )}
              </div>
            ) : (
              <div className="courses-grid">
                {videos.map((video) => (
                  <Link to={`/video/${video.id}`} className="course-card-link" key={video.id} aria-label={`Ver detalles de ${video.title}`}>
                    <article className="course-card video-card">
                      <div className="course-thumbnail video-thumbnail">
                        <video
                          src={video.video_url}
                          className="course-img video-player"
                          preload="metadata"
                          muted
                        />
                        <div className="video-overlay">
                          <span className="play-button" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </span>
                        </div>
                      </div>
                      <div className="course-info">
                        <div className="video-badges">
                          {getCategoryBadge(video.category)}
                          {getLevelBadge(video.academic_level)}
                        </div>
                        <h3 className="course-title">{video.title}</h3>
                        {video.description && (
                          <p className="course-description">{video.description}</p>
                        )}
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  )
}