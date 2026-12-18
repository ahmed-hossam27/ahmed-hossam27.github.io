import { useEffect, useRef, useState } from 'react'
import { Download, FolderKanban, Home, Mail, Search, User } from 'lucide-react'
import { profile } from '../data/profile.js'
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './BrandIcons.jsx'

const sections = [
  { key: 'home', id: 'hero', label: 'Home', href: '#top', icon: Home },
  { key: 'projects', id: 'projects', label: 'Projects', href: '#projects', icon: FolderKanban },
  { key: 'about', id: 'about', label: 'About', href: '#about', icon: User },
  { key: 'contact', id: 'contact', label: 'Contact', href: '#contact', icon: Mail },
]

const actions = [
  { key: 'github', label: 'GitHub', href: profile.github, icon: GithubIcon, external: true },
  { key: 'linkedin', label: 'LinkedIn', href: profile.linkedin, icon: LinkedinIcon, external: true },
  { key: 'cv', label: 'Download CV', href: profile.cv, icon: Download, download: true },
  {
    key: 'whatsapp',
    label: 'WhatsApp',
    href: profile.whatsapp,
    icon: WhatsappIcon,
    external: true,
  },
]

const Tooltip = ({ id, children }) => (
  <span
    role="tooltip"
    id={id}
    className="pointer-events-none absolute bottom-full left-1/2 mb-3 -translate-x-1/2 whitespace-nowrap rounded-md border border-[#3a3a46] bg-[#0e0e13] px-2.5 py-1.5 font-mono text-[13px] text-text opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100"
  >
    {children}
  </span>
)

const DockItem = ({ item, active, showLabel }) => {
  const Icon = item.icon
  const tooltipId = `dock-tip-${item.key}`
  const baseClass = `dock-item relative inline-flex h-[38px] w-[38px] items-center justify-center rounded-[14px] transition-colors sm:h-12 sm:w-12 ${
    showLabel ? 'md:w-auto md:gap-1.5 md:px-3' : ''
  } ${
    active
      ? 'bg-accent/15 text-accent'
      : 'text-[#e4e4e7] hover:bg-white/5 hover:text-white'
  }`

  const content = (
    <>
      <Icon className="h-5 w-5 shrink-0 sm:h-[22px] sm:w-[22px]" aria-hidden="true" />
      {showLabel && (
        <span className="hidden font-mono text-[11px] leading-none md:inline">{item.label}</span>
      )}
      {active && (
        <span
          className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent"
          aria-hidden="true"
        />
      )}
    </>
  )

  return (
    <li className={`group relative ${item.mobileHidden ? 'hidden sm:block' : ''}`}>
      {item.onClick ? (
        <button
          type="button"
          onClick={item.onClick}
          data-dock
          aria-label={item.label}
          aria-describedby={tooltipId}
          className={baseClass}
        >
          {content}
        </button>
      ) : (
        <a
          href={item.href}
          data-dock
          aria-label={item.external ? `${item.label} (opens in new tab)` : item.label}
          aria-describedby={tooltipId}
          aria-current={active ? 'true' : undefined}
          target={item.external ? '_blank' : undefined}
          rel={item.external ? 'noopener noreferrer' : undefined}
          download={item.download || undefined}
          className={baseClass}
        >
          {content}
        </a>
      )}
      <Tooltip id={tooltipId}>
        {item.label}
        {item.hint && (
          <kbd className="ml-2 rounded border border-border bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-muted">
            {item.hint}
          </kbd>
        )}
      </Tooltip>
    </li>
  )
}

const Dock = ({ onOpenSearch }) => {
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
      const scale = Math.max(1, 1.35 - distance / 150)
      item.style.setProperty('--s', scale.toFixed(3))
    })
  }

  const resetScale = () => {
    navRef.current
      ?.querySelectorAll('[data-dock]')
      .forEach((item) => item.style.setProperty('--s', '1'))
  }

  const actionItems = [
    ...actions,
    {
      key: 'search',
      label: 'Search',
      icon: Search,
      hint: 'Ctrl K',
      mobileHidden: true,
      onClick: onOpenSearch,
    },
  ]

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-2 sm:px-4">
      <nav
        ref={navRef}
        aria-label="Dock navigation"
        onPointerMove={handleMove}
        onPointerLeave={resetScale}
        className="dock-panel pointer-events-auto flex items-center justify-center"
      >
        <ul className="flex items-center gap-0.5 sm:gap-1.5">
          {sections.map((item) => (
            <DockItem key={item.key} item={item} active={active === item.id} showLabel />
          ))}
        </ul>

        <span className="hidden h-6 w-px shrink-0 bg-border sm:block" aria-hidden="true" />

        <ul className="flex items-center gap-0.5 sm:gap-1.5">
          {actionItems.map((item) => (
            <DockItem key={item.key} item={item} active={false} />
          ))}
        </ul>
      </nav>
    </div>
  )
}

export default Dock
