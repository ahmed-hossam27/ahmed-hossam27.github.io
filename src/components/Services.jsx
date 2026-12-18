import { Database, Layout, Rocket, ShoppingBag, Wrench } from 'lucide-react'
import { profile } from '../data/profile.js'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import SpotlightCard from './SpotlightCard.jsx'

const icons = { Database, Layout, Rocket, ShoppingBag, Wrench }

const Services = () => (
  <section id="services" className="border-b border-border py-24 md:py-28">
    <div className="mx-auto max-w-[1120px] px-6">
      <Reveal>
        <SectionHeader
          number="05"
          label="Services"
          title="What I can build for you"
          description="Focused frontend work, from a single landing page to an API-connected React app."
        />
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
        {profile.services.map((service, index) => {
          const Icon = icons[service.icon] ?? Layout
          const isLarge = index === 0
          const number = String(index + 1).padStart(2, '0')
          return (
            <Reveal
              key={service.title}
              delay={index * 0.05}
              className={`h-full ${
                isLarge ? 'md:col-span-2 lg:col-span-6 lg:row-span-2' : 'lg:col-span-3'
              }`}
            >
              <SpotlightCard
                className={`flex h-full flex-col rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 ${
                  isLarge ? 'relative overflow-hidden p-8 md:p-10' : 'p-6'
                }`}
              >
                {isLarge && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[radial-gradient(closest-side,rgba(52,211,153,0.16),transparent)]"
                  />
                )}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute right-5 top-4 font-mono text-[11px] tracking-[0.2em] text-white/20 ${
                    isLarge ? 'md:right-9 md:top-8 md:text-sm' : ''
                  }`}
                >
                  {number}
                </span>
                <span
                  className={`inline-flex w-fit rounded-lg border border-accent/25 bg-surface-2 text-accent shadow-[0_0_24px_-8px_rgba(52,211,153,0.6)] ${
                    isLarge ? 'p-3' : 'p-2'
                  }`}
                >
                  <Icon size={isLarge ? 24 : 18} aria-hidden="true" />
                </span>
                <h3
                  className={`font-semibold leading-snug text-text ${
                    isLarge ? 'mt-6 text-2xl tracking-tight md:text-3xl' : 'mt-4 text-base'
                  }`}
                >
                  {service.title}
                </h3>
                <p
                  className={`mt-2 leading-relaxed text-muted ${
                    isLarge ? 'max-w-md text-base' : 'text-sm'
                  }`}
                >
                  {service.line}
                </p>
              </SpotlightCard>
            </Reveal>
          )
        })}
      </div>

      <Reveal>
        <p className="mt-8 flex flex-wrap items-center gap-2.5 font-mono text-xs text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(52,211,153,0.9)]" aria-hidden="true" />
          {profile.servicesNote}
          <a href="#contact" className="text-accent underline-offset-4 hover:underline">
            Start a conversation
          </a>
        </p>
      </Reveal>
    </div>
  </section>
)

export default Services
