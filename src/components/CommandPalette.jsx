import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  Copy,
  Download,
  FolderKanban,
  GraduationCap,
  Layers,
  Mail,
  Search,
  User,
  Wrench,
} from 'lucide-react'
import { navLinks, profile } from '../data/profile.js'
import { projects } from '../data/projects.js'
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './BrandIcons.jsx'

const sectionIcons = {
  about: User,
  skills: Layers,
  projects: FolderKanban,
  journey: GraduationCap,
  services: Wrench,
  contact: Mail,
}

const GROUP_ORDER = ['Projects', 'Sections', 'Actions']

const openExternal = (url) => {
  window.open(url, '_blank', 'noopener,noreferrer')
}

const triggerDownload = () => {
  const link = document.createElement('a')
  link.href = profile.cv
  link.download = ''
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

const copyText = async (text) => {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text)
    return
  }
  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.style.position = 'fixed'
  area.style.opacity = '0'
  document.body.appendChild(area)
  area.select()
  document.execCommand('copy')
  document.body.removeChild(area)
}

const scrollToTarget = (id) => {
  const node = document.getElementById(id)
  if (!node) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  node.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}

const CommandPalette = ({ onClose }) => {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [status, setStatus] = useState('')
  const inputRef = useRef(null)
  const dialogRef = useRef(null)
  const previousFocus = useRef(null)

  useEffect(() => {
    previousFocus.current = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    inputRef.current?.focus()

    const handleDocumentKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key === 'Tab') {
        event.preventDefault()
        inputRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleDocumentKeyDown)

    return () => {
      document.removeEventListener('keydown', handleDocumentKeyDown)
      document.body.style.overflow = previousOverflow
      const node = previousFocus.current
      if (node && node !== document.body && typeof node.focus === 'function') {
        node.focus({ preventScroll: true })
      }
    }
  }, [onClose])

  const closeAfter = useCallback(
    (fn) => {
      onClose()
      window.setTimeout(fn, 0)
    },
    [onClose],
  )

  const items = useMemo(() => {
    const projectItems = projects.map((project) => ({
      id: `project-${project.slug}`,
      group: 'Projects',
      title: project.title,
      subtitle: project.category,
      keywords: `${project.title} ${project.category} ${project.tech.join(' ')} ${project.slug} project`,
      icon: FolderKanban,
      run: () => closeAfter(() => scrollToTarget(project.slug)),
      secondary: {
        label: 'Live demo',
        run: () => {
          openExternal(project.live)
          onClose()
        },
      },
    }))

    const sectionItems = navLinks.map((link) => ({
      id: `section-${link.id}`,
      group: 'Sections',
      title: link.label,
      subtitle: `Jump to #${link.id}`,
      keywords: `${link.label} section ${link.id}`,
      icon: sectionIcons[link.id] ?? Layers,
      run: () => closeAfter(() => scrollToTarget(link.id)),
    }))

    const actionItems = [
      {
        id: 'action-cv',
        group: 'Actions',
        title: 'Download CV',
        subtitle: 'Ahmed-Hossam-CV.pdf',
        keywords: 'download cv resume pdf',
        icon: Download,
        run: () => {
          triggerDownload()
          onClose()
        },
      },
      {
        id: 'action-copy-email',
        group: 'Actions',
        title: 'Copy email',
        subtitle: profile.email,
        keywords: 'copy email mail clipboard address',
        icon: Copy,
        run: async () => {
          try {
            await copyText(profile.email)
            setStatus(`Copied ${profile.email}`)
          } catch {
            setStatus('Could not copy email')
          }
        },
      },
      {
        id: 'action-github',
        group: 'Actions',
        title: 'Open GitHub',
        subtitle: profile.github.replace('https://', ''),
        keywords: 'github profile repositories code open',
        icon: GithubIcon,
        run: () => {
          openExternal(profile.github)
          onClose()
        },
      },
      {
        id: 'action-linkedin',
        group: 'Actions',
        title: 'Open LinkedIn',
        subtitle: profile.linkedin.replace('https://', ''),
        keywords: 'linkedin profile connect open',
        icon: LinkedinIcon,
        run: () => {
          openExternal(profile.linkedin)
          onClose()
        },
      },
      {
        id: 'action-whatsapp',
        group: 'Actions',
        title: 'Open WhatsApp',
        subtitle: profile.phone,
        keywords: 'whatsapp chat message phone open',
        icon: WhatsappIcon,
        run: () => {
          openExternal(profile.whatsapp)
          onClose()
        },
      },
    ]

    return [...projectItems, ...sectionItems, ...actionItems]
  }, [closeAfter, onClose])

  const normalized = query.trim().toLowerCase()

  const filtered = useMemo(() => {
    if (!normalized) return items
    return items.filter((item) =>
      `${item.title} ${item.keywords}`.toLowerCase().includes(normalized),
    )
  }, [items, normalized])

  useEffect(() => {
    setActiveIndex(0)
  }, [normalized])

  useEffect(() => {
    setStatus('')
  }, [normalized])

  const safeIndex = filtered.length ? Math.min(activeIndex, filtered.length - 1) : -1
  const activeItem = safeIndex >= 0 ? filtered[safeIndex] : null

  useEffect(() => {
    if (!activeItem) return
    document
      .getElementById(`palette-opt-${activeItem.id}`)
      ?.scrollIntoView({ block: 'nearest' })
  }, [activeItem])

  const runItem = (item) => {
    if (item) item.run()
  }

  const runSecondary = (item) => {
    if (item?.secondary) item.secondary.run()
  }

  const handleInputKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      if (filtered.length) setActiveIndex((safeIndex + 1) % filtered.length)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (filtered.length) {
        setActiveIndex((safeIndex - 1 + filtered.length) % filtered.length)
      }
    } else if (event.key === 'Home') {
      event.preventDefault()
      if (filtered.length) setActiveIndex(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      if (filtered.length) setActiveIndex(filtered.length - 1)
    } else if (event.key === 'Enter') {
      event.preventDefault()
      if (!activeItem) return
      if (event.shiftKey && activeItem.secondary) {
        runSecondary(activeItem)
      } else {
        runItem(activeItem)
      }
    }
  }

  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center px-4 pt-[12vh]">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        aria-hidden="true"
        onClick={onClose}
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="relative w-[min(620px,92vw)] overflow-hidden rounded-2xl border border-[#3a3a46] bg-[#0e0e13] shadow-[0_30px_90px_-10px_#000,0_0_60px_-24px_#34d399]"
      >
        <div className="flex items-center gap-3 border-b border-border px-4 py-3.5 focus-within:border-b-accent/40">
          <Search size={18} className="shrink-0 text-muted" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-listbox"
            aria-activedescendant={activeItem ? `palette-opt-${activeItem.id}` : undefined}
            aria-autocomplete="list"
            aria-label="Search projects, sections and actions"
            placeholder="Search projects, sections, actions..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleInputKeyDown}
            autoComplete="off"
            spellCheck="false"
            className="min-w-0 flex-1 bg-transparent text-[15px] text-text placeholder:text-muted focus:outline-none"
          />
          <kbd className="hidden shrink-0 rounded border border-border bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-muted sm:inline">
            Esc
          </kbd>
        </div>

        <div
          id="palette-listbox"
          role="listbox"
          aria-label="Command palette results"
          className="max-h-[min(420px,55vh)] overflow-y-auto p-2"
        >
          {filtered.length === 0 && (
            <p className="px-3 py-8 text-center text-sm text-muted">
              No results for &ldquo;{query.trim()}&rdquo;.
            </p>
          )}

          {GROUP_ORDER.map((group) => {
            const groupItems = filtered.filter((item) => item.group === group)
            if (groupItems.length === 0) return null
            return (
              <div
                key={group}
                role="group"
                aria-labelledby={`palette-group-${group}`}
                className="mb-1 last:mb-0"
              >
                <div
                  id={`palette-group-${group}`}
                  className="px-3 pb-1.5 pt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-accent"
                >
                  {group}
                </div>
                {groupItems.map((item) => {
                  const index = filtered.indexOf(item)
                  const active = index === safeIndex
                  const Icon = item.icon
                  return (
                    <div
                      key={item.id}
                      id={`palette-opt-${item.id}`}
                      role="option"
                      aria-selected={active}
                      onMouseEnter={() => setActiveIndex(index)}
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={(event) => {
                        if (event.target.closest('[data-secondary]')) {
                          event.stopPropagation()
                          runSecondary(item)
                          return
                        }
                        runItem(item)
                      }}
                      className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 transition-colors ${
                        active ? 'bg-white/[0.07]' : 'hover:bg-white/[0.04]'
                      }`}
                    >
                      <span
                        className={`inline-flex h-5 w-5 shrink-0 items-center justify-center ${
                          active ? 'text-accent' : 'text-muted'
                        }`}
                      >
                        <Icon size={17} aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium text-text">
                          {item.title}
                        </span>
                        {item.subtitle && (
                          <span className="mt-0.5 block truncate font-mono text-[11px] text-muted">
                            {item.subtitle}
                          </span>
                        )}
                      </span>
                      {item.secondary && (
                        <span
                          data-secondary
                          className="shrink-0 rounded-md border border-border bg-surface-2 px-2 py-1 font-mono text-[10px] text-muted transition-colors hover:border-accent/50 hover:text-text"
                        >
                          {item.secondary.label} ↗
                        </span>
                      )}
                      {active && (
                        <span className="font-mono text-[10px] text-muted" aria-hidden="true">
                          ↵
                        </span>
                      )}
                    </div>
                  )
                })}
              </div>
            )
          })}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-border px-4 py-2.5 font-mono text-[11px] text-muted">
          <span>↑↓ Navigate · ↵ Select · ⇧↵ Live demo</span>
          <span role="status" aria-live="polite" className={status ? 'text-accent' : 'sr-only'}>
            {status}
          </span>
          <span className="hidden sm:inline">Esc Close</span>
        </div>
      </div>
    </div>
  )
}

export default CommandPalette
