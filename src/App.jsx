import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Journey from './components/Journey.jsx'
import Services from './components/Services.jsx'

const App = () => (
  <div id="top" className="min-h-screen bg-background text-text">
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-background"
    >
      Skip to content
    </a>
    <Navbar />
    <main id="main">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Journey />
      <Services />
      <section id="contact" className="border-b border-border py-24">
        <div className="mx-auto max-w-[1120px] px-6">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">06 / Contact</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            Let&apos;s work together
          </h2>
          <p className="mt-4 text-sm text-muted">Section content coming in the next phase.</p>
        </div>
      </section>
    </main>
  </div>
)

export default App
