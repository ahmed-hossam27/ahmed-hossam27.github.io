import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'

const FOCUSABLE =
  'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'

const CertificateLightbox = ({ certificate, onClose }) => {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    const previouslyFocused = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key !== 'Tab') return

      const focusable = dialogRef.current?.querySelectorAll(FOCUSABLE)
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
  }, [onClose])

  const source = certificate.provider ?? certificate.issuer

  return createPortal(
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={`${certificate.title} certificate`}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-border bg-surface p-5 shadow-2xl md:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close certificate preview"
          className="absolute right-4 top-4 z-10 inline-flex items-center justify-center rounded-lg border border-border bg-surface-2 p-2 text-muted transition-colors hover:border-accent/50 hover:text-text"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <img
          src={certificate.image}
          alt={`${certificate.title} certificate${source ? ` from ${source}` : ''}`}
          className="w-full rounded-xl border border-border bg-background object-contain"
        />

        <div className="mt-5 pr-10">
          <h3 className="text-lg font-semibold tracking-tight text-text">{certificate.title}</h3>
          <p className="mt-1 font-mono text-xs text-muted">
            {[source ? `Issued by ${source}` : null, certificate.date].filter(Boolean).join(' · ')}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{certificate.description}</p>
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default CertificateLightbox
