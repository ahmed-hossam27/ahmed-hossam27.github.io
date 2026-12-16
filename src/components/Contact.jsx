import { useEffect, useRef, useState } from 'react'
import { Check, Copy, Github, Linkedin, Mail, MessageCircle } from 'lucide-react'
import { profile } from '../data/profile.js'
import ContactForm from './ContactForm.jsx'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'

const contactItems = [
  {
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
    copy: true,
  },
  {
    label: 'WhatsApp',
    value: profile.phone,
    href: profile.whatsapp,
    icon: MessageCircle,
    copy: true,
  },
  {
    label: 'LinkedIn',
    value: 'https://linkedin.com/in/ahmed-hossam-848949354',
    href: profile.linkedin,
    icon: Linkedin,
  },
  {
    label: 'GitHub',
    value: 'https://github.com/ahmed-hossam27',
    href: profile.github,
    icon: Github,
  },
]

const CopyButton = ({ value, label }) => {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => () => clearTimeout(timerRef.current), [])

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value)
      } else {
        const area = document.createElement('textarea')
        area.value = value
        area.setAttribute('readonly', '')
        area.style.position = 'fixed'
        area.style.opacity = '0'
        document.body.appendChild(area)
        area.select()
        document.execCommand('copy')
        document.body.removeChild(area)
      }
      setCopied(true)
      clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? `${label} copied to clipboard` : `Copy ${label}`}
      className="inline-flex shrink-0 items-center justify-center rounded-lg border border-border bg-surface-2 p-2 text-muted transition-colors hover:border-accent/50 hover:text-text"
    >
      {copied ? (
        <Check size={15} className="text-accent" aria-hidden="true" />
      ) : (
        <Copy size={15} aria-hidden="true" />
      )}
      <span className="sr-only" aria-live="polite">
        {copied ? `${label} copied to clipboard` : ''}
      </span>
    </button>
  )
}

const Contact = () => (
  <section id="contact" className="border-b border-border py-24 md:py-32">
    <div className="mx-auto max-w-[1120px] px-6">
      <Reveal>
        <SectionHeader
          number="06"
          label="Contact"
          title="Let's work together"
          description="Have a project, an internship or a junior role in mind? Send a message and I'll get back to you."
        />
      </Reveal>

      <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <Reveal>
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            Contact details
          </h3>
          <ul className="mt-5 space-y-3">
            {contactItems.map((item) => {
              const Icon = item.icon
              const external = item.href.startsWith('http')
              return (
                <li
                  key={item.label}
                  className="flex items-center gap-4 rounded-xl border border-border bg-surface p-4"
                >
                  <span className="inline-flex shrink-0 rounded-lg border border-border bg-surface-2 p-2.5 text-accent">
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      {item.label}
                    </p>
                    <a
                      href={item.href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      className="mt-0.5 block break-all text-sm text-text transition-colors hover:text-accent"
                    >
                      {item.value}
                      {external && <span className="sr-only"> (opens in new tab)</span>}
                    </a>
                  </div>
                  {item.copy && <CopyButton value={item.value} label={item.label} />}
                </li>
              )
            })}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </div>
  </section>
)

export default Contact
