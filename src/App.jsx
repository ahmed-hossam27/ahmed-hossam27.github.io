import { useCallback, useState } from 'react'
import Hero from './components/Hero.jsx'
import TechMarquee from './components/TechMarquee.jsx'
import ProofStrip from './components/ProofStrip.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Journey from './components/Journey.jsx'
import Services from './components/Services.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import CertificateLightbox from './components/CertificateLightbox.jsx'
import Dock from './components/Dock.jsx'
import CursorSpotlight from './components/CursorSpotlight.jsx'

const App = () => {
  const [activeCertificate, setActiveCertificate] = useState(null)
  const handleCloseCertificate = useCallback(() => setActiveCertificate(null), [])

  return (
    <div id="top" className="min-h-screen bg-background text-text">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-background"
      >
        Skip to content
      </a>
      <main id="main">
        <Hero />
        <TechMarquee />
        <ProofStrip />
        <About onOpenCertificate={setActiveCertificate} />
        <Skills />
        <Projects />
        <Journey onOpenCertificate={setActiveCertificate} />
        <Services />
        <Contact />
      </main>
      <Footer />
      <Dock />
      <CursorSpotlight />
      {activeCertificate && (
        <CertificateLightbox certificate={activeCertificate} onClose={handleCloseCertificate} />
      )}
    </div>
  )
}

export default App
