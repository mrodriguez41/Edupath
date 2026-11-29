import { Routes, Route, Outlet } from 'react-router-dom'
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

function PublicLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  )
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
      </Routes>
    </AuthProvider>
  )
}

export default App