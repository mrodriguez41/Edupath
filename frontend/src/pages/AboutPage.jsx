import Navbar from '../components/Navbar'
import AboutHero from '../components/AboutHero'
import MissionVision from '../components/MissionVision'
import Values from '../components/Values'
import Objectives from '../components/Objectives'
import MainBannerCTA from '../components/MainBannerCTA'
import Footer from '../components/Footer'

export default function AboutPage() {
  return (
    <div className="about-page">
      <a href="#main-content" className="skip-link">Saltar al contenido principal</a>

      <Navbar />

      <main id="main-content" role="main">
        <AboutHero />
        <MissionVision />
        <Values />
        <Objectives />
        <MainBannerCTA />
      </main>

      <Footer />
    </div>
  )
}