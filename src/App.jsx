import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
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
import Dock from './components/Dock.jsx'
import CursorSpotlight from './components/CursorSpotlight.jsx'

const CertificateLightbox = lazy(() => import('./components/CertificateLightbox.jsx'))
const CommandPalette = lazy(() => import('./components/CommandPalette.jsx'))

const App = () => {
  const [activeCertificate, setActiveCertificate] = useState(null)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const handleCloseCertificate = useCallback(() => setActiveCertificate(null), [])
  const openPalette = useCallback(() => setPaletteOpen(true), [])
  const closePalette = useCallback(() => setPaletteOpen(false), [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen((open) => !open)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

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
      <Dock onOpenSearch={openPalette} />
      <CursorSpotlight />
      {activeCertificate && (
        <Suspense fallback={null}>
          <CertificateLightbox
            certificate={activeCertificate}
            onClose={handleCloseCertificate}
          />
        </Suspense>
      )}
      {paletteOpen && (
        <Suspense fallback={null}>
          <CommandPalette onClose={closePalette} />
        </Suspense>
      )}
    </div>
  )
}

export default App
