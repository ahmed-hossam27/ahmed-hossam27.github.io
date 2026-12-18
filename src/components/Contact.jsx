import { useEffect, useRef, useState } from 'react'
import { Check, Copy, Mail } from 'lucide-react'
import { profile } from '../data/profile.js'
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './BrandIcons.jsx'
import ContactForm from './ContactForm.jsx'
import MagneticLink from './MagneticLink.jsx'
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
    icon: WhatsappIcon,
    copy: true,
  },
  {
    label: 'LinkedIn',
    value: profile.linkedin.replace('https://', ''),
    href: profile.linkedin,
    icon: LinkedinIcon,
  },
  {
    label: 'GitHub',
    value: profile.github.replace('https://', ''),
    href: profile.github,
    icon: GithubIcon,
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

const meshStyle = {
  backgroundImage:
    'radial-gradient(42% 55% at 50% 0%, rgba(52,211,153,0.24), transparent 70%), radial-gradient(32% 46% at 20% 10%, rgba(34,211,238,0.16), transparent 72%), radial-gradient(34% 48% at 82% 6%, rgba(139,92,246,0.22), transparent 72%)',
}

const Contact = () => (
  <section id="contact" className="relative overflow-hidden border-b border-border pt-24 pb-36 md:pt-28 md:pb-44">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[560px]"
      style={meshStyle}
    />

    <div className="relative mx-auto max-w-[1120px] px-6">
      <Reveal>
        <SectionHeader
          number="06"
          label="Contact"
          title="Let's build something together."
          description="Have a project, an internship or a junior role in mind? Send a message and I'll get back to you."
        />
      </Reveal>

      <Reveal>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <MagneticLink
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-background shadow-[0_0_40px_-12px_rgba(52,211,153,0.9)] transition-colors hover:bg-accent/90"
          >
            <Mail size={16} aria-hidden="true" />
            Email me
          </MagneticLink>
          <a
            href={profile.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface/80 px-5 py-3 text-sm font-medium text-text backdrop-blur transition-colors hover:border-accent/50"
          >
            <WhatsappIcon size={16} />
            WhatsApp
            <span className="sr-only"> (opens in new tab)</span>
          </a>
        </div>
      </Reveal>

      <div className="mt-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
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
                  className="group flex items-center gap-4 rounded-xl border border-border bg-surface p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-colors hover:border-accent/30"
                >
                  <span className="inline-flex shrink-0 rounded-lg border border-border bg-surface-2 p-2.5 text-[#e4e4e7]">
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
