import { Award, GraduationCap } from 'lucide-react'
import { certificates, education } from '../data/certificates.js'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import SpotlightCard from './SpotlightCard.jsx'

const CertificateCard = ({ certificate, onOpen }) => (
  <SpotlightCard className="w-full rounded-xl lg:w-[320px] lg:shrink-0">
    <button
      type="button"
      onClick={() => onOpen(certificate)}
      aria-label={`Open certificate preview: ${certificate.title}`}
      className="group flex w-full items-center gap-4 rounded-xl border border-border bg-surface p-3 text-left transition-colors hover:border-accent/50"
    >
      <img
        src={certificate.image}
        alt={`${certificate.title} certificate thumbnail`}
        width={112}
        height={84}
        loading="lazy"
        className="aspect-[4/3] w-20 shrink-0 rounded-lg border border-border object-cover"
      />
      <span className="min-w-0">
        <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
          <Award size={12} aria-hidden="true" />
          Certificate
        </span>
        <span className="mt-1 block text-sm font-medium leading-snug text-text">
          {certificate.title}
        </span>
        {certificate.provider !== null && (
          <span className="mt-0.5 block text-xs text-muted">
            Issued by {certificate.provider}
          </span>
        )}
        <span className="mt-0.5 block font-mono text-[11px] text-muted">{certificate.date}</span>
      </span>
    </button>
  </SpotlightCard>
)

const TimelineDot = ({ muted = false }) => (
  <span
    aria-hidden="true"
    className={`absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-background md:-left-[45px] ${
      muted ? 'bg-muted' : 'bg-accent shadow-[0_0_0_4px_rgba(52,211,153,0.15)]'
    }`}
  />
)

const Journey = ({ onOpenCertificate }) => (
  <section id="journey" className="border-b border-border py-24 md:py-28">
    <div className="mx-auto max-w-[1120px] px-6">
      <Reveal>
        <SectionHeader
          number="04"
          label="Journey"
          title="Education & certificates"
          description="Where I trained, what I completed, and what I'm studying now."
        />
      </Reveal>

      <ol className="relative mt-14 space-y-12 border-l border-accent/30 pl-6 md:pl-10">
        {certificates.map((certificate) => (
          <li key={certificate.id} className="relative">
            <Reveal>
              <TimelineDot />
              <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-start lg:gap-8">
                <div>
                  <p className="font-mono text-xs text-accent">{certificate.date}</p>
                  <h3 className="mt-2 max-w-2xl text-xl font-semibold tracking-tight md:text-2xl">
                    {certificate.timelineTitle}
                  </h3>
                  {certificate.provider !== null && (
                    <p className="mt-1.5 font-mono text-xs text-muted">
                      Issued by {certificate.provider}
                    </p>
                  )}
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                    {certificate.description}
                  </p>

                  {certificate.topics.length > 0 && (
                    <ul
                      className="mt-5 flex max-w-2xl flex-wrap gap-2"
                      aria-label="Topics covered"
                    >
                      {certificate.topics.map((topic) => (
                        <li
                          key={topic}
                          className="rounded-md border border-border bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted transition-colors hover:border-accent/40 hover:text-text"
                        >
                          {topic}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <CertificateCard certificate={certificate} onOpen={onOpenCertificate} />
              </div>
            </Reveal>
          </li>
        ))}

        <li className="relative">
          <Reveal>
            <TimelineDot muted />
            <p className="font-mono text-xs text-accent">{education.date}</p>
            <h3 className="mt-2 flex items-center gap-2.5 max-w-2xl text-xl font-semibold tracking-tight md:text-2xl">
              <GraduationCap size={20} className="shrink-0 text-accent" aria-hidden="true" />
              {education.title}
            </h3>
            <p className="mt-2 text-sm text-text">{education.institution}</p>
            <p className="mt-1.5 text-sm text-muted">{education.detail}</p>
          </Reveal>
        </li>
      </ol>
    </div>
  </section>
)

export default Journey
