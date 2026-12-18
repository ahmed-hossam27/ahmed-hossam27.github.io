import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUpRight, BookOpen, Check, ExternalLink } from 'lucide-react'
import { GithubIcon } from './BrandIcons.jsx'
import { projects } from '../data/projects.js'
import { profile } from '../data/profile.js'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import SpotlightCard from './SpotlightCard.jsx'

const CaseStudyDrawer = lazy(() => import('./CaseStudyDrawer.jsx'))

const displayUrl = (live) => {
  try {
    const url = new URL(live)
    return `${url.host}${url.pathname === '/' ? '' : url.pathname}`
  } catch {
    return live
  }
}

const BrowserFrame = ({ project, eager }) => (
  <div className="browser-frame overflow-hidden rounded-xl border border-border bg-surface shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
    <div className="flex items-center gap-2 border-b border-border bg-surface-2 px-3.5 py-2.5">
      <span className="flex shrink-0 gap-1.5" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-red-400/50" />
        <span className="h-2 w-2 rounded-full bg-amber-400/50" />
        <span className="h-2 w-2 rounded-full bg-accent/60" />
      </span>
      <span className="mx-1 min-w-0 flex-1 truncate rounded-md border border-border bg-background px-2.5 py-1 text-center font-mono text-[10px] text-muted sm:text-[11px]">
        {displayUrl(project.live)}
      </span>
    </div>
    <img
      src={project.image}
      width={project.width}
      height={project.height}
      alt={project.alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      className="aspect-[16/10] h-auto w-full object-cover"
    />
  </div>
)

const ProjectCard = ({ project, index, onOpenCase }) => {
  const caseButtonRef = useRef(null)
  const number = String(index + 1).padStart(2, '0')
  const features = project.features.slice(0, 4)

  return (
    <article
      id={project.slug}
      className="project-card group relative overflow-hidden rounded-[32px] border border-border bg-[linear-gradient(160deg,#14141b,#0b0b0f)] p-6 md:p-10"
      style={{ '--stack-top': `${90 + index * 20}px`, zIndex: index + 1 }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 top-0 select-none font-mono text-[180px] font-bold leading-none tracking-tighter text-[#ffffff07] md:-right-4 md:text-[260px]"
      >
        {number}
      </span>

      <div className="relative z-10 grid items-center gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-10">
        <div className="min-w-0">
          <p
            className="font-mono text-[11px] uppercase tracking-[0.2em]"
            style={{ color: project.accent }}
          >
            {project.category}
          </p>
          <h3 className="mt-3 text-[36px] font-extrabold leading-[0.98] tracking-[-0.04em] text-text sm:text-[42px] lg:text-[56px]">
            {project.title}
          </h3>
          <p className="mt-4 text-[15px] leading-relaxed text-muted md:text-base">
            {project.pitch}
          </p>

          <ul className="mt-5 space-y-2.5">
            {features.map((feature, featureIndex) => (
              <li
                key={feature}
                className={`${
                  featureIndex > 2 ? 'hidden md:flex' : 'flex'
                } gap-2.5 text-sm leading-relaxed text-muted`}
              >
                <Check size={15} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <ul className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((item) => (
              <li
                key={item}
                className="rounded-md border border-border bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-muted"
              >
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live demo (opens in new tab)`}
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-background transition-colors hover:bg-accent/90"
            >
              Live demo
              <ExternalLink size={15} aria-hidden="true" />
            </a>
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub repository (opens in new tab)`}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text transition-colors hover:border-accent/50"
            >
              <GithubIcon size={15} />
              GitHub
            </a>
            <button
              ref={caseButtonRef}
              type="button"
              onClick={() => onOpenCase(project, caseButtonRef.current)}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text transition-colors hover:border-accent/50"
            >
              <BookOpen size={15} aria-hidden="true" />
              Case study
            </button>
          </div>
        </div>

        <div className="relative order-first min-w-0 md:order-none">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-8 rounded-[40px] blur-3xl"
            style={{ background: `radial-gradient(closest-side, ${project.accent}38, transparent)` }}
          />
          <div className="relative">
            <BrowserFrame project={project} eager={index === 0} />
          </div>
        </div>
      </div>
    </article>
  )
}

const Projects = () => {
  const [repoCount, setRepoCount] = useState(null)
  const [caseStudy, setCaseStudy] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    fetch('https://api.github.com/users/ahmed-hossam27', { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (data && typeof data.public_repos === 'number') setRepoCount(data.public_repos)
      })
      .catch(() => {})

    return () => controller.abort()
  }, [])

  const openCaseStudy = useCallback((project, trigger) => {
    setCaseStudy({ project, trigger })
  }, [])

  const closeCaseStudy = useCallback(() => setCaseStudy(null), [])

  return (
    <section id="projects" className="border-b border-border py-24 md:py-28">
      <div className="mx-auto max-w-[1120px] px-6">
        <Reveal>
          <SectionHeader
            number="03"
            label="Projects"
            title="Selected projects"
            description="Things I built, shipped and debugged. Each one is live and open on GitHub."
          />
        </Reveal>

        <div className="relative mt-14 space-y-6 md:space-y-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
              onOpenCase={openCaseStudy}
            />
          ))}
        </div>

        <Reveal>
          <SpotlightCard className="mt-16 flex flex-col items-start justify-between gap-5 rounded-2xl border border-border bg-surface px-6 py-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-base font-semibold text-text">More on GitHub</h3>
              <p className="mt-1 text-sm text-muted">
                {repoCount
                  ? `${repoCount} public repositories, including smaller experiments and practice builds.`
                  : 'Smaller experiments, practice repositories and source code.'}
              </p>
            </div>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-border bg-surface-2 px-4 py-2 text-sm font-medium text-text transition-colors hover:border-accent/50"
            >
              Visit GitHub profile
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </SpotlightCard>
        </Reveal>
      </div>

      {caseStudy && (
        <Suspense fallback={null}>
          <CaseStudyDrawer
            project={caseStudy.project}
            trigger={caseStudy.trigger}
            onClose={closeCaseStudy}
          />
        </Suspense>
      )}
    </section>
  )
}

export default Projects
