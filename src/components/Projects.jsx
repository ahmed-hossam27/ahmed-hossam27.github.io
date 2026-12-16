import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, ExternalLink, Github } from 'lucide-react'
import { projects } from '../data/projects.js'
import { profile } from '../data/profile.js'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'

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
      <Github size={15} aria-hidden="true" />
      GitHub
    </a>
  </div>
)

const TechTags = ({ tech }) => (
  <ul className="flex flex-wrap gap-2">
    {tech.map((item) => (
      <li
        key={item}
        className="rounded-md border border-border bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted"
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

const ProjectImage = ({ project, eager }) => (
  <div className="overflow-hidden rounded-2xl border border-border bg-surface transition-colors duration-300 group-hover:border-accent/50">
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
)

const FeaturedProject = ({ project, index }) => {
  const reversed = index % 2 === 1
  const number = String(index + 1).padStart(2, '0')

  return (
    <Reveal>
      <article className="group grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-12">
        <div className={reversed ? 'lg:order-2' : ''}>
          <ProjectImage project={project} eager={index === 0} />
        </div>

        <div className={reversed ? 'lg:order-1' : ''}>
          <p className="font-mono text-xs text-accent">
            {number} / {project.slug}
          </p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight md:text-3xl">{project.title}</h3>
          <p className="mt-3 leading-relaxed text-muted">{project.pitch}</p>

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

const GridProject = ({ project, index }) => (
  <Reveal delay={(index % 2) * 0.08} className="h-full">
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50">
      <div className="overflow-hidden border-b border-border">
        <img
          src={project.image}
          width={project.width}
          height={project.height}
          alt={project.alt}
          loading="lazy"
          className="aspect-[16/10] h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-xs text-accent">
          {String(index + 1).padStart(2, '0')} / {project.slug}
        </p>
        <h3 className="mt-2 text-xl font-bold tracking-tight">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{project.pitch}</p>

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
    </article>
  </Reveal>
)

const Projects = () => {
  const featured = projects.filter((project) => project.featured)
  const rest = projects.filter((project) => !project.featured)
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
    <section id="projects" className="border-b border-border py-24 md:py-32">
      <div className="mx-auto max-w-[1120px] px-6">
        <Reveal>
          <SectionHeader
            number="03"
            label="Projects"
            title="Selected projects"
            description="Things I built, shipped and debugged. Each one is live and open on GitHub."
          />
        </Reveal>

        <div className="mt-14 space-y-16 md:space-y-24">
          {featured.map((project, index) => (
            <FeaturedProject key={project.slug} project={project} index={index} />
          ))}
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {rest.map((project, index) => (
            <GridProject key={project.slug} project={project} index={index + featured.length} />
          ))}
        </div>

        <Reveal>
          <div className="mt-16 flex flex-col items-start justify-between gap-5 rounded-2xl border border-border bg-surface px-6 py-6 sm:flex-row sm:items-center">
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
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default Projects
