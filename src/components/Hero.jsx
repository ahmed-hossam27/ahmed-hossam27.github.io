import { ArrowDown, Download, MapPin, Mail } from 'lucide-react'
import { profile } from '../data/profile.js'
import Reveal from './Reveal.jsx'

const Hero = () => {
  const { hero, photo, status, cv } = profile

  return (
    <section id="hero" className="relative overflow-hidden border-b border-border">
      <div className="hero-dots absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1120px] px-6 pt-20 pb-24 md:pt-28 md:pb-32">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-3.5 py-1.5 font-mono text-xs text-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              {status}
            </p>

            <p className="mt-8 font-mono text-sm text-accent">{hero.eyebrow}</p>

            <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">
              I build fast, clean <span className="text-accent">{hero.accentWord}</span> interfaces.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              {hero.subtext}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-background transition-colors hover:bg-accent/90"
              >
                View projects
                <ArrowDown size={16} aria-hidden="true" />
              </a>
              <a
                href={cv}
                download
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-2.5 text-sm font-medium text-text transition-colors hover:border-accent/50"
              >
                <Download size={16} aria-hidden="true" />
                Download CV
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-muted transition-colors hover:text-accent"
              >
                <Mail size={16} aria-hidden="true" />
                Contact me
              </a>
            </div>

            <ul className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2.5 font-mono text-[13px] text-text/90">
              {hero.tech.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.12} className="mx-auto w-full max-w-sm lg:max-w-none">
            <div className="relative">
              <div
                className="absolute -inset-8 rounded-full bg-[radial-gradient(closest-side,rgba(52,211,153,0.2),transparent)]"
                aria-hidden="true"
              />
              <img
                src={photo.small}
                srcSet={`${photo.small} 600w, ${photo.large} 1200w`}
                sizes="(min-width: 1024px) 420px, 320px"
                width={photo.width}
                height={photo.height}
                alt={photo.alt}
                fetchPriority="high"
                decoding="async"
                className="relative h-auto w-full rounded-2xl border border-border object-cover object-center"
              />
            </div>
            <p className="mt-4 flex items-center justify-center gap-1.5 font-mono text-xs text-muted">
              <MapPin size={13} aria-hidden="true" />
              {profile.location}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default Hero
