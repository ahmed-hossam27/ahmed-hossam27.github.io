import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, ExternalLink } from 'lucide-react'
import { GithubIcon } from './BrandIcons.jsx'
import { projectFilters, projects } from '../data/projects.js'
import { profile } from '../data/profile.js'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import SpotlightCard from './SpotlightCard.jsx'

const displayUrl = (live) => {
  try {
    const url = new URL(live)
    return `${url.host}${url.pathname === '/' ? '' : url.pathname}`
  } catch {
    return live
  }
}

const matchesFilter = (project, filter) => {
  if (filter === 'All') return true
  return project.tech.some((tech) =>
    filter === 'Tailwind' ? tech.startsWith('Tailwind') : tech === filter,
  )
}

const BrowserFrame = ({ project, eager }) => (
  <div className="overflow-hidden bg-surface">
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
    <div className="overflow-hidden">
      <img
        src={project.image}
        width={project.width}
        height={project.height}
        alt={project.alt}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        className="aspect-[16/10] h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    </div>
  </div>
)

const ActionLinks = ({ project }) => (
  <div className="flex flex-wrap items-center gap-3">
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
  </div>
)

const TechTags = ({ tech }) => (
  <ul className="flex flex-wrap gap-2">
    {tech.map((item) => (
      <li
        key={item}
        className="rounded-md border border-border bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted transition-colors hover:border-accent/40 hover:text-text"
      >
        {item}
      </li>
    ))}
  </ul>
)

const FeatureList = ({ features }) => (
  <ul className="space-y-2.5">
    {features.map((feature) => (
      <li key={feature} className="flex gap-2.5 text-sm leading-relaxed text-muted">
        <Check size={15} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
        <span>{feature}</span>
      </li>
    ))}
  </ul>
)

const RoleLine = ({ role }) => (
  <p className="mt-3 font-mono text-[11px] text-muted">
    Role: <span className="text-text/90">{role}</span>
  </p>
)

const FeaturedProject = ({ project, index, dimmed }) => {
  const reversed = index % 2 === 1
  const number = String(index + 1).padStart(2, '0')

  return (
    <Reveal>
      <article
        className={`group grid gap-8 transition-opacity duration-300 lg:grid-cols-2 lg:items-center lg:gap-12 ${
          dimmed ? 'opacity-30' : 'opacity-100'
        }`}
      >
        <div className={reversed ? 'lg:order-2' : ''}>
          <SpotlightCard className="overflow-hidden rounded-2xl border border-border bg-surface transition-colors duration-300 group-hover:border-accent/50">
            <BrowserFrame project={project} eager={index === 0} />
          </SpotlightCard>
        </div>

        <div className={reversed ? 'lg:order-1' : ''}>
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-4xl font-semibold tracking-tight text-accent md:text-5xl">
              {number}
            </span>
            <span className="font-mono text-xs text-muted">{project.slug}</span>
          </div>
          <h3 className="mt-3 text-2xl font-bold tracking-tight md:text-3xl">{project.title}</h3>
          <p className="mt-3 leading-relaxed text-muted">{project.pitch}</p>
          <RoleLine role={project.role} />

          <div className="mt-6">
            <FeatureList features={project.features} />
          </div>

          <div className="mt-6">
            <TechTags tech={project.tech} />
          </div>

          <div className="mt-7">
            <ActionLinks project={project} />
          </div>
        </div>
      </article>
    </Reveal>
  )
}

const GridProject = ({ project, index, dimmed }) => (
  <Reveal delay={(index % 2) * 0.08} className="h-full">
    <SpotlightCard
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 ${
        dimmed ? 'opacity-30' : 'opacity-100'
      }`}
    >
      <BrowserFrame project={project} eager={false} />

      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-xs text-accent">
          {String(index + 1).padStart(2, '0')} / {project.slug}
        </p>
        <h3 className="mt-2 text-xl font-bold tracking-tight">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{project.pitch}</p>
        <RoleLine role={project.role} />

        <div className="mt-5">
          <FeatureList features={project.features} />
        </div>

        <div className="mt-5">
          <TechTags tech={project.tech} />
        </div>

        <div className="mt-auto pt-7">
          <ActionLinks project={project} />
        </div>
      </div>
    </SpotlightCard>
  </Reveal>
)

const Projects = () => {
  const featured = projects.filter((project) => project.featured)
  const rest = projects.filter((project) => !project.featured)
  const [filter, setFilter] = useState('All')
  const [repoCount, setRepoCount] = useState(null)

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

        <div
          className="mt-10 flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter projects by technology"
        >
          {projectFilters.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setFilter(option)}
              aria-pressed={filter === option}
              className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors ${
                filter === option
                  ? 'border-accent/60 bg-accent/10 text-accent'
                  : 'border-border bg-surface text-muted hover:border-accent/40 hover:text-text'
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="mt-12 space-y-16 md:space-y-24">
          {featured.map((project, index) => (
            <FeaturedProject
              key={project.slug}
              project={project}
              index={index}
              dimmed={!matchesFilter(project, filter)}
            />
          ))}
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {rest.map((project, index) => (
            <GridProject
              key={project.slug}
              project={project}
              index={index + featured.length}
              dimmed={!matchesFilter(project, filter)}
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
    </section>
  )
}

export default Projects
