import { Award } from 'lucide-react'
import { certificates, education } from '../data/certificates.js'
import { profile } from '../data/profile.js'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import SpotlightCard from './SpotlightCard.jsx'

const cardClass =
  'flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-colors duration-300 hover:border-accent/30'

const About = ({ onOpenCertificate }) => {
  const { about } = profile
  const diploma = certificates.find((certificate) => certificate.id === 'route-diploma')

  return (
    <section id="about" className="border-b border-border py-24 md:py-28">
      <div className="mx-auto max-w-[1120px] px-6">
        <Reveal>
          <SectionHeader
            number="01"
            label="About"
            title="A frontend developer who ships."
            description="React-focused, trained at Route Academy, and still studying computer science."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <Reveal className="h-full lg:col-span-7">
            <SpotlightCard className={`${cardClass} md:p-8`}>
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                Profile
              </h3>
              <div className="mt-5 space-y-5 text-[15px] leading-relaxed text-muted md:text-base">
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.06} className="h-full lg:col-span-5">
            <SpotlightCard className={cardClass}>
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
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.08} className="h-full lg:col-span-4">
            <SpotlightCard className={cardClass}>
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                Currently
              </h3>
              <p className="mt-5 flex items-start gap-3 text-base leading-relaxed text-text">
                <span className="relative mt-1.5 flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                {about.currently}
              </p>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.12} className="h-full lg:col-span-4">
            <SpotlightCard className={cardClass}>
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                Education
              </h3>
              <p className="mt-5 text-base font-medium text-text">{education.title}</p>
              <p className="mt-1 text-sm text-muted">{education.detail}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{education.institution}</p>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.16} className="h-full lg:col-span-4">
            <SpotlightCard className={cardClass}>
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                Training
              </h3>
              <p className="mt-5 text-base font-medium text-text">{diploma.title}</p>
              <p className="mt-1 text-sm text-muted">{diploma.issuer}</p>
              <p className="mt-1 font-mono text-xs text-muted">{diploma.date}</p>
              <button
                type="button"
                onClick={() => onOpenCertificate(diploma)}
                className="mt-5 inline-flex w-fit items-center gap-1.5 font-mono text-xs text-accent underline-offset-4 transition-colors hover:underline"
              >
                <Award size={13} aria-hidden="true" />
                View certificate
              </button>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default About
