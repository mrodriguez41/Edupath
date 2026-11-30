import { Routes, Route, Outlet, Navigate, useNavigate, useLocation } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { ProtectedRoute } from './components/ProtectedRoute'
import Navbar from './components/Navbar'
import AboutPage from './pages/AboutPage'
import MainPlaceholder from './pages/MainPlaceholder'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import AdminDashboard from './pages/AdminDashboard'
import ModDashboard from './pages/ModDashboard'
import VideoManagement from './pages/VideoManagement'
import CoursesPage from './pages/CoursesPage'
import VideoDetailPage from './pages/VideoDetailPage'
import React from 'react'

function PublicLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  )
}

// Fallback route: redirect to previous page or home on 404
function NotFoundFallback() {
  const navigate = useNavigate()
  const location = useLocation()
  
  // Try to go back to previous page, fallback to home
  React.useEffect(() => {
    if (window.history.length > 1) {
      navigate(-1, { replace: true })
    } else {
      navigate('/', { replace: true })
    }
  }, [navigate])
  
  return null
}

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<AboutPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>
        <Route path="/main" element={<MainPlaceholder />} />
        <Route path="/cursos" element={<CoursesPage />} />
        <Route path="/video/:videoId" element={<VideoDetailPage />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/mod"
          element={
            <ProtectedRoute allowedRoles={['admin', 'moderator']}>
              <ModDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/gestion-videos"
          element={
            <ProtectedRoute allowedRoles={['admin', 'moderator']}>
              <VideoManagement />
            </ProtectedRoute>
          }
        />
        {/* Catch-all: redirect to previous page or home on 404 */}
        <Route path="*" element={<NotFoundFallback />} />
      </Routes>
    </AuthProvider>
  )
}

export default App