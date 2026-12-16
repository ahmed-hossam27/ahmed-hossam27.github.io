import { Database, Layout, Rocket, ShoppingBag, Wrench } from 'lucide-react'
import { profile } from '../data/profile.js'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'

const icons = { Database, Layout, Rocket, ShoppingBag, Wrench }

const Services = () => (
  <section id="services" className="border-b border-border py-24 md:py-32">
    <div className="mx-auto max-w-[1120px] px-6">
      <Reveal>
        <SectionHeader
          number="05"
          label="Services"
          title="What I can build for you"
          description="Focused frontend work, from a single landing page to an API-connected React app."
        />
      </Reveal>

      <div className="mt-12 flex flex-wrap justify-center gap-4">
        {profile.services.map((service, index) => {
          const Icon = icons[service.icon] ?? Layout
          return (
            <Reveal
              key={service.title}
              delay={index * 0.05}
              className="h-full w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.67rem)]"
            >
              <article className="flex h-full flex-col rounded-xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40">
                <span className="inline-flex w-fit rounded-lg border border-border bg-surface-2 p-2 text-accent">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-semibold leading-snug text-text">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{service.line}</p>
              </article>
            </Reveal>
          )
        })}
      </div>

      <Reveal>
        <p className="mt-8 flex flex-wrap items-center gap-2.5 font-mono text-xs text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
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
