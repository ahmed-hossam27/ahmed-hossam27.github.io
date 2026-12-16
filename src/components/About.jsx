import { Check } from 'lucide-react'
import { profile } from '../data/profile.js'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'

const About = () => {
  const { about } = profile

  return (
    <section id="about" className="border-b border-border py-24 md:py-32">
      <div className="mx-auto max-w-[1120px] px-6">
        <Reveal>
          <SectionHeader
            number="01"
            label="About"
            title="A frontend developer who ships."
            description="React-focused, trained at Route Academy, and still studying computer science."
          />
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <Reveal>
            <div className="space-y-5 text-[15px] leading-relaxed text-muted md:text-base">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <ul className="mt-10 grid gap-3 sm:grid-cols-3">
              {about.facts.map((fact) => (
                <li
                  key={fact}
                  className="flex items-center gap-2.5 rounded-xl border border-border bg-surface px-4 py-3 text-sm text-text"
                >
                  <Check size={15} className="shrink-0 text-accent" aria-hidden="true" />
                  {fact}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-border bg-surface p-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                At a glance
              </h3>
              <dl className="mt-4 divide-y divide-border">
                {about.glance.map((row) => (
                  <div key={row.label} className="flex items-start justify-between gap-6 py-3">
                    <dt className="font-mono text-xs text-muted">{row.label}</dt>
                    <dd
                      className={`text-right text-sm ${
                        row.label === 'Status' ? 'text-accent' : 'text-text'
                      }`}
                    >
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default About
