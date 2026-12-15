import Navbar from './components/Navbar.jsx'

const sections = [
  { id: 'about', number: '01', label: 'About', title: 'About me' },
  { id: 'skills', number: '02', label: 'Skills', title: 'Skills & tools' },
  { id: 'projects', number: '03', label: 'Projects', title: 'Selected projects' },
  { id: 'journey', number: '04', label: 'Journey', title: 'Education & certificates' },
  { id: 'services', number: '05', label: 'Services', title: 'What I can build for you' },
  { id: 'contact', number: '06', label: 'Contact', title: "Let's work together" },
]

const PlaceholderSection = ({ id, number, label, title }) => (
  <section id={id} className="border-b border-border py-24">
    <div className="mx-auto max-w-[1120px] px-6">
      <p className="font-mono text-xs uppercase tracking-widest text-accent">
        {number} / {label}
      </p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
      <p className="mt-4 text-sm text-muted">Section content coming in the next phase.</p>
    </div>
  </section>
)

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
      <section id="hero" className="border-b border-border py-24">
        <div className="mx-auto max-w-[1120px] px-6">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">Hero</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">Hero placeholder</h1>
        </div>
      </section>
      {sections.map((section) => (
        <PlaceholderSection key={section.id} {...section} />
      ))}
    </main>
  </div>
)

export default App
