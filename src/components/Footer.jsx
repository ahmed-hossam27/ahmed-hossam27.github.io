import { Download, Mail } from 'lucide-react'
import { navLinks, profile } from '../data/profile.js'
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './BrandIcons.jsx'

const socials = [
  { label: 'GitHub', href: profile.github, icon: GithubIcon, external: true },
  { label: 'LinkedIn', href: profile.linkedin, icon: LinkedinIcon, external: true },
  { label: 'WhatsApp', href: profile.whatsapp, icon: WhatsappIcon, external: true },
  { label: 'Email', href: `mailto:${profile.email}`, icon: Mail, external: false },
]

const Footer = () => (
  <footer className="py-12 pb-28 md:py-14 md:pb-32">
    <div className="mx-auto max-w-[1120px] px-6">
      <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-start">
        <div>
          <p className="text-base font-semibold tracking-tight text-text">{profile.name}</p>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
            Frontend developer from Cairo building fast, clean React interfaces and shipping them
            to the web.
          </p>
          <ul className="mt-5 flex items-center gap-2" aria-label="Social links">
            {socials.map((social) => {
              const Icon = social.icon
              return (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target={social.external ? '_blank' : undefined}
                    rel={social.external ? 'noopener noreferrer' : undefined}
                    aria-label={
                      social.external
                        ? `${social.label} (opens in new tab)`
                        : social.label
                    }
                    className="inline-flex rounded-lg border border-border bg-surface p-2.5 text-[#e4e4e7] transition-colors hover:border-accent/50 hover:text-white"
                  >
                    <Icon size={16} aria-hidden="true" />
                  </a>
                </li>
              )
            })}
          </ul>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm md:justify-end">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className="text-muted transition-colors hover:text-text"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
        <div className="font-mono text-[11px] text-muted">
          <p>© 2026 Ahmed Hossam. Built with React &amp; Tailwind CSS.</p>
          <p className="mt-1.5">
            Lighthouse 100 / 100 / 100 / 100 (mobile, PageSpeed Insights)
          </p>
        </div>
        <a
          href={profile.cv}
          download
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text transition-colors hover:border-accent/50"
        >
          <Download size={15} aria-hidden="true" />
          Download CV
        </a>
      </div>
    </div>
  </footer>
)

export default Footer
