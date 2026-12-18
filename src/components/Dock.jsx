import { useEffect, useRef, useState } from 'react'
import {
  Download,
  FolderKanban,
  Github,
  Home,
  Linkedin,
  Mail,
  MessageCircle,
  Search,
  User,
} from 'lucide-react'
import { profile } from '../data/profile.js'

const sections = [
  { key: 'home', id: 'hero', label: 'Home', href: '#top', icon: Home },
  { key: 'projects', id: 'projects', label: 'Projects', href: '#projects', icon: FolderKanban },
  { key: 'about', id: 'about', label: 'About', href: '#about', icon: User },
  { key: 'contact', id: 'contact', label: 'Contact', href: '#contact', icon: Mail },
]

const actions = [
  { key: 'github', label: 'GitHub', href: profile.github, icon: Github, external: true },
  { key: 'linkedin', label: 'LinkedIn', href: profile.linkedin, icon: Linkedin, external: true },
  { key: 'cv', label: 'Download CV', href: profile.cv, icon: Download, download: true },
  {
    key: 'whatsapp',
    label: 'WhatsApp',
    href: profile.whatsapp,
    icon: MessageCircle,
    external: true,
  },
]

const Tooltip = ({ id, children }) => (
  <span
    role="tooltip"
    id={id}
    className="pointer-events-none absolute bottom-full left-1/2 mb-3 -translate-x-1/2 whitespace-nowrap rounded-md border border-border bg-surface px-2 py-1 font-mono text-[10px] text-text opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100"
  >
    {children}
  </span>
)

const DockItem = ({ item, active }) => {
  const Icon = item.icon
  const tooltipId = `dock-tip-${item.key}`

  return (
    <li className="group relative">
      <a
        href={item.href}
        data-dock
        aria-label={item.external ? `${item.label} (opens in new tab)` : item.label}
        aria-describedby={tooltipId}
        aria-current={active ? 'true' : undefined}
        target={item.external ? '_blank' : undefined}
        rel={item.external ? 'noopener noreferrer' : undefined}
        download={item.download || undefined}
        className={`dock-item relative inline-flex h-10 w-10 items-center justify-center rounded-xl transition-colors hover:bg-white/5 hover:text-text sm:h-11 sm:w-11 ${
          active ? 'text-accent' : 'text-muted'
        }`}
      >
        <Icon size={18} aria-hidden="true" />
        {active && (
          <span
            className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent"
            aria-hidden="true"
          />
        )}
      </a>
      <Tooltip id={tooltipId}>{item.label}</Tooltip>
    </li>
  )
}

const Dock = () => {
  const navRef = useRef(null)
  const [active, setActive] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )

    sections
      .map((item) => document.getElementById(item.id))
      .filter(Boolean)
      .forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  const handleMove = (event) => {
    const nav = navRef.current
    if (!nav || event.pointerType !== 'mouse') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    nav.querySelectorAll('[data-dock]').forEach((item) => {
      const rect = item.getBoundingClientRect()
      const distance = Math.abs(event.clientX - (rect.left + rect.width / 2))
      const scale = Math.max(1, 1.5 - distance / 150)
      item.style.setProperty('--s', scale.toFixed(3))
    })
  }

  const resetScale = () => {
    navRef.current
      ?.querySelectorAll('[data-dock]')
      .forEach((item) => item.style.setProperty('--s', '1'))
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center sm:bottom-5 sm:px-4">
      <nav
        ref={navRef}
        aria-label="Dock navigation"
        onPointerMove={handleMove}
        onPointerLeave={resetScale}
        className="dock-safe pointer-events-auto flex w-full items-center justify-between gap-0.5 border-t border-border bg-surface px-2 pt-1.5 sm:w-auto sm:justify-center sm:gap-1 sm:rounded-2xl sm:border sm:bg-surface/80 sm:px-2 sm:py-2 sm:shadow-[0_10px_40px_rgba(0,0,0,0.55)] sm:backdrop-blur-md"
      >
        <ul className="flex items-center gap-0.5 sm:gap-1">
          {sections.map((item) => (
            <DockItem key={item.key} item={item} active={active === item.id} />
          ))}
        </ul>

        <span className="mx-0.5 h-6 w-px shrink-0 bg-border sm:mx-1" aria-hidden="true" />

        <ul className="flex items-center gap-0.5 sm:gap-1">
          {actions.map((item) => (
            <DockItem key={item.key} item={item} active={false} />
          ))}
          <li className="group relative">
            <button
              type="button"
              disabled
              data-dock
              aria-label="Search (coming soon)"
              aria-describedby="dock-tip-search"
              className="dock-item inline-flex h-10 w-10 cursor-not-allowed items-center justify-center rounded-xl text-muted opacity-40 sm:h-11 sm:w-11"
            >
              <Search size={18} aria-hidden="true" />
            </button>
            <Tooltip id="dock-tip-search">Search (coming soon)</Tooltip>
          </li>
        </ul>
      </nav>
    </div>
  )
}

export default Dock
