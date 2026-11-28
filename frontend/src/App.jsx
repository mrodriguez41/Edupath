import { Routes, Route } from 'react-router-dom'
import AboutPage from './pages/AboutPage'
import MainPlaceholder from './pages/MainPlaceholder'

function App() {
  return (
    <Routes>
      <Route path="/" element={<AboutPage />} />
      <Route path="/main" element={<MainPlaceholder />} />
    </Routes>
  )
}

export default App