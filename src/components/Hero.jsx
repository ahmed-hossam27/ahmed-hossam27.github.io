import { ArrowDown, Download } from 'lucide-react'
import { profile } from '../data/profile.js'
import NetworkBackground from './NetworkBackground.jsx'

const lineClasses = ['', 'text-gradient', 'hero-outline']

const Hero = () => {
  const { hero, photo, status, cv } = profile

  return (
    <section id="hero" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-32 top-0 h-[560px] w-[560px] rounded-full bg-[radial-gradient(closest-side,rgba(52,211,153,0.16),transparent)]" />
        <div className="absolute right-0 top-24 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(139,92,246,0.14),transparent)]" />
        <div className="absolute bottom-0 left-1/3 h-[460px] w-[460px] rounded-full bg-[radial-gradient(closest-side,rgba(34,211,238,0.12),transparent)]" />
      </div>

      <NetworkBackground />

      <div className="hero-vignette pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1120px] px-6 pt-20 pb-24 sm:pt-24 md:pb-28">
        <p
          className="hero-enter inline-flex max-w-full items-center gap-2.5 rounded-full border border-border bg-surface px-3.5 py-1.5 font-mono text-[11px] leading-snug text-muted sm:text-xs"
          style={{ '--hero-delay': '0ms' }}
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          <span className="min-w-0">{status}</span>
        </p>

        <h1 className="display-hero mt-7 text-text">
          {hero.lines.map((line, index) => (
            <span
              key={line}
              className={`hero-enter block ${lineClasses[index]}`}
              style={{ '--hero-delay': `${80 + index * 80}ms` }}
            >
              {line}
            </span>
          ))}
        </h1>

        <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-16">
          <div>
            <p
              className="hero-enter max-w-xl text-base leading-relaxed text-muted text-pretty md:text-lg"
              style={{ '--hero-delay': '340ms' }}
            >
              {hero.lead}
            </p>

            <div
              className="hero-enter mt-8 flex flex-wrap items-center gap-3"
              style={{ '--hero-delay': '400ms' }}
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-background shadow-[0_0_32px_-8px_rgba(52,211,153,0.9)] transition-colors hover:bg-accent/90"
              >
                {hero.primary}
                <ArrowDown size={16} aria-hidden="true" />
              </a>
              <a
                href={cv}
                download
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-medium text-text transition-colors hover:border-accent/50"
              >
                <Download size={16} aria-hidden="true" />
                {hero.secondary}
              </a>
            </div>
          </div>

          <div
            className="hero-rise relative w-full max-w-[420px] justify-self-center lg:justify-self-end"
            style={{ '--hero-delay': '380ms' }}
          >
            <div
              className="pointer-events-none absolute -inset-10 rounded-full bg-[radial-gradient(closest-side,rgba(52,211,153,0.22),transparent)]"
              aria-hidden="true"
            />
            <div className="photo-frame relative">
              <img
                src={photo.small}
                srcSet={`${photo.small} 600w, ${photo.large} 1200w`}
                sizes="(min-width: 1024px) 420px, 320px"
                width={photo.width}
                height={photo.height}
                alt={photo.alt}
                fetchPriority="high"
                decoding="async"
              />
            </div>

            <span className="absolute -left-3 -top-3 z-10 inline-flex items-center gap-2 rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-text shadow-lg sm:-left-4 sm:-top-4">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              {hero.photoChips.top}
            </span>
            <span className="absolute -bottom-3 -right-3 z-10 rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-text shadow-lg sm:-bottom-4 sm:-right-4">
              {hero.photoChips.bottom}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
