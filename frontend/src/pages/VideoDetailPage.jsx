import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'
import Navbar from '../components/Navbar'

export default function VideoDetailPage() {
  const { videoId } = useParams()
  const { user } = useAuth()
  const [video, setVideo] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadVideo()
  }, [videoId])

  const loadVideo = async () => {
    setLoading(true)
    setError('')
    try {
      const data = await api.getVideos()
      const found = data.find(v => v.id === videoId)
      if (found) {
        setVideo(found)
      } else {
        setError('Video no encontrado')
      }
    } catch (err) {
      setError('Error al cargar el video')
    } finally {
      setLoading(false)
    }
  }

  const getCategoryBadge = (category) => (
    <span className="badge badge-category">{category}</span>
  )

  const getLevelBadge = (level) => (
    <span className="badge badge-level">{level}</span>
  )

  if (loading) {
    return (
      <div className="video-detail-page">
        <Navbar />
        <main className="main-content">
          <div className="container">
            <div className="courses-loading">
              <div className="spinner" style={{ width: '40px', height: '40px', borderWidth: '3px' }} />
              <p>Cargando video...</p>
            </div>
          </div>
        </main>
      </div>
    )
  }

  if (error || !video) {
    return (
      <div className="video-detail-page">
        <Navbar />
        <main className="main-content">
          <div className="container">
            <div className="courses-empty">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="empty-icon" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <h3>Video no encontrado</h3>
              <p>{error || 'El video no existe o ha sido eliminado.'}</p>
              <Link to="/main" className="btn btn-primary">
                Volver a cursos
              </Link>
            </div>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="video-detail-page">
      <Navbar />

      <main className="main-content">
        <div className="container">
          <Link to="/main" className="btn btn-outline back-link" style={{ marginBottom: 'var(--spacing-6)' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Volver a cursos
          </Link>

          <article className="video-detail">
            <div className="video-player-wrapper">
              <video
                controls
                src={video.video_url}
                className="video-detail-player"
                poster={video.thumbnail_url}
              >
                Tu navegador no soporta reproducción de video.
              </video>
            </div>

            <div className="video-detail-info">
              <div className="video-badges">
                {getCategoryBadge(video.category)}
                {getLevelBadge(video.academic_level)}
              </div>

              <h1 className="video-detail-title">{video.title}</h1>

              {video.description && (
                <div className="video-detail-description">
                  <p>{video.description}</p>
                </div>
              )}

              <div className="video-detail-meta">
                <div className="meta-item">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                  <span>Subido por: {video.created_by_name || video.created_by}</span>
                </div>
                <div className="meta-item">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <span>Creado: {new Date(video.created_at).toLocaleDateString('es-ES', { day: '2-digit', month: 'long', year: 'numeric' })}</span>
                </div>
              </div>

              {user && (user.role === 'admin' || user.role === 'moderator') && (
                <div className="video-detail-actions">
                  <Link to="/gestion-videos" className="btn btn-outline">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <polyline points="16 18 22 12 16 6" />
                      <polyline points="8 6 2 12 8 18" />
                    </svg>
                    Gestionar videos
                  </Link>
                </div>
              )}
            </div>
          </article>
        </div>
      </main>
    </div>
  )
}