import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'

export default function ModDashboard() {
  const { user } = useAuth()
  const [users, setUsers] = useState([])
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)
  const [videosLoading, setVideosLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('users')
  const [error, setError] = useState('')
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
    loadUsers()
    loadVideos()
    loadMetadata()
  }, [])

  const loadUsers = async () => {
    try {
      const data = await api.getUsers()
      setUsers(data)
    } catch (err) {
      setError('Error al cargar usuarios')
    } finally {
      setLoading(false)
    }
  }

  const loadVideos = async () => {
    setVideosLoading(true)
    try {
      const data = await api.getVideos()
      setVideos(data)
    } catch (err) {
      setError('Error al cargar videos')
    } finally {
      setVideosLoading(false)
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

  const handleStatusChange = async (userId, newStatus) => {
    try {
      await api.updateUserStatus(userId, newStatus)
      setUsers(users.map(u => u.id === userId ? { ...u, status: newStatus } : u))
    } catch (err) {
      setError('Error al cambiar estado')
      setTimeout(() => setError(''), 3000)
    }
  }

  const getRoleBadge = (role) => {
    const styles = {
      admin: 'badge-admin',
      moderator: 'badge-mod',
      student: 'badge-student',
    }
    return <span className={`badge ${styles[role] || ''}`}>{role}</span>
  }

  const getStatusBadge = (status) => {
    const styles = {
      active: 'badge-active',
      suspended: 'badge-suspended',
    }
    return <span className={`badge ${styles[status] || ''}`}>{status}</span>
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

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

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
    <div className="mod-page">
      <header className="admin-header">
        <div className="container admin-header-inner">
          <Link to="/main" className="admin-logo" aria-label="Ir a la plataforma">
            <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" focusable="false">
              <rect width="48" height="48" rx="12" fill="currentColor" />
              <path d="M14 24L21 31L34 17" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>EduPath Moderación</span>
          </Link>
          <div className="admin-user">
            <span className="user-name">{user?.full_name}</span>
            {getRoleBadge(user?.role)}
            <Link to="/main" className="btn btn-secondary btn-sm">Ver Plataforma</Link>
          </div>
        </div>
      </header>

      <main className="admin-main" role="main">
        <div className="container">
          <nav className="admin-tabs" role="tablist" aria-label="Secciones de moderación">
            <button
              role="tab"
              aria-selected={activeTab === 'users'}
              className={`admin-tab ${activeTab === 'users' ? 'active' : ''}`}
              onClick={() => setActiveTab('users')}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
              Gestión de Usuarios
            </button>
            <button
              role="tab"
              aria-selected={activeTab === 'videos'}
              className={`admin-tab ${activeTab === 'videos' ? 'active' : ''}`}
              onClick={() => setActiveTab('videos')}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <polygon points="23 7 16 12 23 17 23 7" />
                <rect x="1" y="5" width="15" height="14" rx="2" />
                <path d="M16 9l5 5-5 5" />
              </svg>
              Gestión de Videos
            </button>
          </nav>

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

          {activeTab === 'users' && (
            <section className="admin-section" aria-labelledby="users-heading">
              <div className="section-header-section">
                <h2 id="users-heading">Gestión de Usuarios</h2>
                <p>Ver y moderar cuentas de usuarios. Los administradores no pueden ser suspendidos.</p>
              </div>

              <div className="admin-table-container">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th scope="col">Usuario</th>
                      <th scope="col">Email</th>
                      <th scope="col">Rol</th>
                      <th scope="col">Estado</th>
                      <th scope="col">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr>
                        <td colSpan="5" className="loading-cell">
                          <div className="spinner" />
                          Cargando usuarios...
                        </td>
                      </tr>
                    ) : users.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="empty-cell">No hay usuarios registrados</td>
                      </tr>
                    ) : (
                      users.map((u) => (
                        <tr key={u.id}>
                          <td>
                            <div className="user-cell">
                              <span className="user-avatar" aria-hidden="true">
                                {u.full_name?.charAt(0)?.toUpperCase()}
                              </span>
                              <span className="user-fullname">{u.full_name}</span>
                            </div>
                          </td>
                          <td>{u.email}</td>
                          <td>{getRoleBadge(u.role)}</td>
                          <td>{getStatusBadge(u.status)}</td>
                          <td>
                            <div className="admin-actions">
                              {u.role !== 'admin' && u.id !== user?.id && (
                                <select
                                  value={u.status}
                                  onChange={(e) => handleStatusChange(u.id, e.target.value)}
                                  aria-label={`Cambiar estado de ${u.full_name}`}
                                  className="status-select"
                                >
                                  <option value="active">Activo</option>
                                  <option value="suspended">Suspendido</option>
                                </select>
                              )}
                              {u.role === 'admin' && (
                                <span className="admin-protected" title="Los administradores no pueden ser suspendidos">
                                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                  </svg>
                                  Protegido
                                </span>
                              )}
                              {u.id === user?.id && (
                                <span className="self-protected" title="No puedes modificar tu propio estado">
                                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                                    <circle cx="12" cy="12" r="10" />
                                    <line x1="12" y1="8" x2="12" y2="12" />
                                    <line x1="12" y1="16" x2="12.01" y2="16" />
                                  </svg>
                                  Tu cuenta
                                </span>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {activeTab === 'videos' && (
            <section className="admin-section" aria-labelledby="videos-heading">
              <div className="video-management-content">
                <div className="video-upload-card">
                  <div className="card-header">
                    <div className="card-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <polygon points="23 7 16 12 23 17 23 7" />
                        <rect x="1" y="5" width="15" height="14" rx="2" />
                        <path d="M16 9l5 5-5 5" />
                      </svg>
                    </div>
                    <div>
                      <h3>Subir Nuevo Video</h3>
                      <p className="card-subtitle">Arrastra o selecciona un archivo de video para subirlo a Cloudinary</p>
                    </div>
                  </div>

                  {error && activeTab === 'videos' && (
                    <div className="admin-error" role="alert">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="8" x2="12" y2="12" />
                        <line x1="12" y1="16" x2="12.01" y2="16" />
                      </svg>
                      <span>{error}</span>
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
                          placeholder="Ej: Introducción a React"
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
                          placeholder="Descripción opcional del contenido del video"
                          disabled={uploading}
                        />
                      </div>

                      <div className="form-group full-width">
                        <label htmlFor="videoFile">Archivo de Video *</label>
                        <div className="file-upload-area" onClick={() => fileInputRef.current?.click()}>
                          <input
                            type="file"
                            id="videoFile"
                            name="videoFile"
                            accept="video/*"
                            onChange={handleFileChange}
                            required
                            disabled={uploading}
                            ref={fileInputRef}
                            className="file-input"
                          />
                          <div className="file-upload-content">
                            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                              <polyline points="17 8 12 3 7 8" />
                              <line x1="12" y1="3" x2="12" y2="15" />
                            </svg>
                            <p className="file-upload-text">
                              <strong>Arrastra y suelta</strong> o haz clic para seleccionar
                            </p>
                            <p className="file-upload-hint">MP4, WebM, MOV, AVI • Sin límite de tamaño</p>
                          </div>
                          {formData.videoFile && (
                            <div className="file-selected">
                              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                <polyline points="22 4 12 14.01 9 11.01" />
                              </svg>
                              <span>{formData.videoFile.name}</span>
                              <button type="button" onClick={(e) => { e.preventDefault(); setFormData(prev => ({ ...prev, videoFile: null })); fileInputRef.current.value = ''; }} className="file-remove" aria-label="Eliminar archivo">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                  <line x1="18" y1="6" x2="6" y2="18" />
                                  <line x1="6" y1="6" x2="18" y2="18" />
                                </svg>
                              </button>
                            </div>
                          )}
                        </div>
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
                        <p>Subiendo a Cloudinary... {uploadProgress}%</p>
                      </div>
                    )}

                    <div className="form-actions">
                      <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={uploading || !formData.videoFile}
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
                          <>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                              <polyline points="17 8 12 3 7 8" />
                              <line x1="12" y1="3" x2="12" y2="15" />
                            </svg>
                            Subir Video
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>

                <div className="videos-list-card">
                  <div className="card-header">
                    <div className="card-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <rect x="2" y="2" width="20" height="20" rx="2" />
                        <path d="M16 2v20M8 2v20" />
                        <path d="M2 12h20" />
                      </svg>
                    </div>
                    <div>
                      <h3>Videos Subidos</h3>
                      <p className="card-subtitle">{videos.length} video{videos.length !== 1 ? 's' : ''} en la plataforma</p>
                    </div>
                  </div>

                  <div className="admin-table-container">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th scope="col">Miniatura</th>
                          <th scope="col">Título</th>
                          <th scope="col">Categoría</th>
                          <th scope="col">Nivel</th>
                          <th scope="col">Fecha</th>
                          <th scope="col">Acciones</th>
                        </tr>
                      </thead>
                      <tbody>
                        {videosLoading ? (
                          <tr>
                            <td colSpan="6" className="loading-cell">
                              <div className="spinner" />
                              Cargando videos...
                            </td>
                          </tr>
                        ) : videos.length === 0 ? (
                          <tr>
                            <td colSpan="6" className="empty-cell">
                              <div className="empty-state">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                                  <polygon points="23 7 16 12 23 17 23 7" />
                                  <rect x="1" y="5" width="15" height="14" rx="2" />
                                  <path d="M16 9l5 5-5 5" />
                                </svg>
                                <p>No hay videos subidos aún</p>
                                <p className="empty-hint">Sube tu primer video usando el formulario de arriba</p>
                              </div>
                            </td>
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
                              <td>{new Date(v.created_at).toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' })}</td>
                              <td>
                                <button
                                  onClick={() => handleDelete(v.id)}
                                  className="btn btn-outline btn-sm btn-danger"
                                  disabled={videosLoading}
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
                </div>
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  )
}