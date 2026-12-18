import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { Check, ExternalLink, X } from 'lucide-react'
import { GithubIcon } from './BrandIcons.jsx'

const FOCUSABLE =
  'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'

const rows = [
  { key: 'problem', label: 'THE GOAL' },
  { key: 'built', label: 'WHAT I BUILT' },
  { key: 'hardPart', label: 'CHALLENGE' },
]

const CaseStudyDrawer = ({ project, trigger, onClose }) => {
  const panelRef = useRef(null)
  const closeRef = useRef(null)
  const titleId = `case-study-title-${project.slug}`

  useEffect(() => {
    const previouslyFocused = trigger || document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key !== 'Tab') return

      const focusable = panelRef.current?.querySelectorAll(FOCUSABLE)
      if (!focusable || focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus()
      }
    }
  }, [onClose, trigger])

  return createPortal(
    <div
      className="fixed inset-0 z-[80] flex justify-end bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="flex h-full w-[min(520px,100vw)] flex-col overflow-y-auto border-l border-border bg-surface p-6 shadow-[-30px_0_80px_rgba(0,0,0,0.6)] sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p
              className="font-mono text-[11px] uppercase tracking-[0.2em]"
              style={{ color: project.accent }}
            >
              {project.category}
            </p>
            <h2
              id={titleId}
              className="mt-2 text-3xl font-extrabold tracking-[-0.03em] text-text sm:text-4xl"
            >
              {project.title}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex shrink-0 items-center justify-center rounded-lg border border-border bg-surface-2 p-2 text-muted transition-colors hover:border-accent/50 hover:text-text"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 space-y-6">
          {rows.map((row) => (
            <section key={row.key}>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                {row.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-[15px]">
                {project.caseStudy[row.key]}
              </p>
            </section>
          ))}

          <section>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">FEATURES</h3>
            <ul className="mt-3 space-y-2">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex gap-2.5 text-sm leading-relaxed text-muted sm:text-[15px]"
                >
                  <Check size={15} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">STACK</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.tech.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-border bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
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
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-2 px-4 py-2 text-sm font-medium text-text transition-colors hover:border-accent/50"
          >
            <GithubIcon size={15} />
            GitHub
          </a>
        </div>
      </aside>
    </div>,
    document.body,
  )
}

export default CaseStudyDrawer
