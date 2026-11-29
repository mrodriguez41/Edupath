import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'

export default function VideoManagement() {
  const { user } = useAuth()
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [categories, setCategories] = useState([])
  const [academicLevels, setAcademicLevels] = useState([])

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    academic_level: '',
    videoFile: null,
  })

  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [signature, setSignature] = useState(null)

  const fileInputRef = useRef(null)

  useEffect(() => {
    loadVideos()
    loadMetadata()
  }, [])

  const loadVideos = async () => {
    try {
      const data = await api.getVideos()
      setVideos(data)
    } catch (err) {
      setError('Error al cargar videos')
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

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setFormData(prev => ({ ...prev, videoFile: file }))
    }
  }

  const getSignature = async () => {
    try {
      const data = await api.getUploadSignature()
      setSignature(data)
      return data
    } catch (err) {
      setError('Error al obtener firma de subida')
      throw err
    }
  }

  const uploadToCloudinary = async (file, signatureData) => {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('api_key', signatureData.api_key)
    formData.append('timestamp', signatureData.timestamp)
    formData.append('signature', signatureData.signature)
    formData.append('folder', signatureData.folder)
    formData.append('resource_type', 'video')

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${signatureData.cloud_name}/video/upload`,
      {
        method: 'POST',
        body: formData,
      }
    )

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(errorData.error?.message || 'Error al subir a Cloudinary')
    }

    return response.json()
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!formData.title || !formData.category || !formData.academic_level || !formData.videoFile) {
      setError('Por favor completa todos los campos obligatorios')
      return
    }

    setUploading(true)
    setUploadProgress(0)

    try {
      const sig = await getSignature()

      const xhr = new XMLHttpRequest()
      const cloudinaryFormData = new FormData()
      cloudinaryFormData.append('file', formData.videoFile)
      cloudinaryFormData.append('api_key', sig.api_key)
      cloudinaryFormData.append('timestamp', sig.timestamp)
      cloudinaryFormData.append('signature', sig.signature)
      cloudinaryFormData.append('folder', sig.folder)
      cloudinaryFormData.append('resource_type', 'video')
      if (sig.chunk_size) {
        cloudinaryFormData.append('chunk_size', sig.chunk_size)
      }

      return new Promise((resolve, reject) => {
        xhr.upload.addEventListener('progress', (event) => {
          if (event.lengthComputable) {
            const progress = Math.round((event.loaded / event.total) * 100)
            setUploadProgress(progress)
          }
        })

        xhr.addEventListener('load', async () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            try {
              const result = JSON.parse(xhr.responseText)
              await saveVideoMetadata(result)
              resolve()
            } catch (err) {
              reject(err)
            }
          } else {
            try {
              const errorData = JSON.parse(xhr.responseText)
              reject(new Error(errorData.error?.message || 'Error al subir video'))
            } catch {
              reject(new Error('Error al subir video'))
            }
          }
        })

        xhr.addEventListener('error', () => {
          reject(new Error('Error de red al subir video'))
        })

        xhr.open('POST', `https://api.cloudinary.com/v1_1/${sig.cloud_name}/video/upload`)
        xhr.send(cloudinaryFormData)
      })
    } catch (err) {
      setError(err.message || 'Error al procesar la subida')
      setUploading(false)
      setUploadProgress(0)
    }
  }

  const saveVideoMetadata = async (cloudinaryResult) => {
    try {
      await api.createVideo({
        title: formData.title,
        description: formData.description,
        video_url: cloudinaryResult.secure_url,
        cloudinary_public_id: cloudinaryResult.public_id,
        category: formData.category,
        academic_level: formData.academic_level,
      })

      setSuccess('Video subido correctamente')
      setFormData({
        title: '',
        description: '',
        category: '',
        academic_level: '',
        videoFile: null,
      })
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
      loadVideos()
    } catch (err) {
      setError(err.message || 'Error al guardar metadatos del video')
    } finally {
      setUploading(false)
      setUploadProgress(0)
    }
  }

  const handleDelete = async (videoId) => {
    if (!window.confirm('¿Estás seguro de que quieres eliminar este video?')) return

    try {
      await api.deleteVideo(videoId)
      setSuccess('Video eliminado correctamente')
      loadVideos()
    } catch (err) {
      setError(err.message || 'Error al eliminar video')
    }
  }

  const getCategoryBadge = (category) => (
    <span className="badge badge-category">{category}</span>
  )

  const getLevelBadge = (level) => (
    <span className="badge badge-level">{level}</span>
  )

  return (
    <div className="video-management-page">
      <header className="admin-header">
        <div className="container admin-header-inner">
          <Link to="/main" className="admin-logo" aria-label="Ir a la plataforma">
            <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" focusable="false">
              <rect width="48" height="48" rx="12" fill="currentColor" />
              <path d="M14 24L21 31L34 17" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>EduPath Gestión de Videos</span>
          </Link>
          <div className="admin-user">
            <span className="user-name">{user?.full_name}</span>
            <Link to="/main" className="btn btn-secondary btn-sm">Ver Plataforma</Link>
          </div>
        </div>
      </header>

      <main className="admin-main" role="main">
        <div className="container">
          <section className="admin-section" aria-labelledby="upload-heading">
            <div className="section-header-section">
              <h2 id="upload-heading">Subir Nuevo Video</h2>
              <p>Sube videos de cursos directamente a Cloudinary y gestiona sus metadatos</p>
            </div>

            {error && (
              <div className="admin-error" role="alert">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div className="admin-success" role="status">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                <span>{success}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="video-upload-form" encType="multipart/form-data">
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="title">Título *</label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    placeholder="Título del video"
                    disabled={uploading}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="category">Categoría *</label>
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                    disabled={uploading}
                  >
                    <option value="">Seleccionar categoría</option>
                    <option value="Matemáticas">Matemáticas</option>
                    <option value="Ciencias">Ciencias</option>
                    <option value="Programación">Programación</option>
                    <option value="Idiomas">Idiomas</option>
                    <option value="Historia">Historia</option>
                    <option value="Inclusión">Inclusión</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="academic_level">Nivel Académico *</label>
                  <select
                    id="academic_level"
                    name="academic_level"
                    value={formData.academic_level}
                    onChange={handleChange}
                    required
                    disabled={uploading}
                  >
                    <option value="">Seleccionar nivel</option>
                    <option value="Primaria">Primaria</option>
                    <option value="Secundaria">Secundaria</option>
                    <option value="Preparatoria">Preparatoria</option>
                  </select>
                </div>

                <div className="form-group full-width">
                  <label htmlFor="description">Descripción</label>
                  <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Descripción opcional del video"
                    disabled={uploading}
                  />
                </div>

                <div className="form-group full-width">
                  <label htmlFor="videoFile">Archivo de Video *</label>
                  <input
                    type="file"
                    id="videoFile"
                    name="videoFile"
                    accept="video/*"
                    onChange={handleFileChange}
                    required
                    disabled={uploading}
                    ref={fileInputRef}
                  />
                  <p className="form-hint">Formatos soportados: MP4, WebM, MOV, AVI. Sin límite de tamaño</p>
                </div>
              </div>

              {uploading && (
                <div className="upload-progress">
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${uploadProgress}%` }}
                      role="progressbar"
                      aria-valuenow={uploadProgress}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label="Progreso de subida"
                    />
                  </div>
                  <p>Subiendo video... {uploadProgress}%</p>
                </div>
              )}

              <div className="form-actions">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={uploading}
                >
                  {uploading ? (
                    <>
                      <svg className="spinner-sm" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
                        <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" />
                      </svg>
                      Subiendo...
                    </>
                  ) : (
                    'Subir Video'
                  )}
                </button>
              </div>
            </form>
          </section>

          <section className="admin-section" aria-labelledby="list-heading">
            <div className="section-header-section">
              <h2 id="list-heading">Videos Subidos</h2>
              <p>Gestiona los videos de cursos disponibles en la plataforma</p>
            </div>

            <div className="admin-table-container">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th scope="col">Miniatura</th>
                    <th scope="col">Título</th>
                    <th scope="col">Categoría</th>
                    <th scope="col">Nivel Académico</th>
                    <th scope="col">Fecha</th>
                    <th scope="col">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="6" className="loading-cell">
                        <div className="spinner" />
                        Cargando videos...
                      </td>
                    </tr>
                  ) : videos.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="empty-cell">No hay videos subidos aún</td>
                    </tr>
                  ) : (
                    videos.map((v) => (
                      <tr key={v.id}>
                        <td>
                          <video
                            src={v.video_url}
                            className="video-thumbnail"
                            muted
                            preload="metadata"
                          />
                        </td>
                        <td>
                          <div className="video-title-cell">
                            <strong>{v.title}</strong>
                            {v.description && <p className="video-description">{v.description}</p>}
                          </div>
                        </td>
                        <td>{getCategoryBadge(v.category)}</td>
                        <td>{getLevelBadge(v.academic_level)}</td>
                        <td>{new Date(v.created_at).toLocaleDateString('es-ES')}</td>
                        <td>
                          <button
                            onClick={() => handleDelete(v.id)}
                            className="btn btn-outline btn-sm btn-danger"
                            disabled={loading}
                            aria-label={`Eliminar video ${v.title}`}
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                              <polyline points="3 6 5 6 21 6" />
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                            </svg>
                            Eliminar
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}