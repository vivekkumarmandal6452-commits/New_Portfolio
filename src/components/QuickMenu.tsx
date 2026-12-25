import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Command, Copy, Download, Hash, MessageSquare, Play, Search, X, type LucideIcon } from 'lucide-react'
import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import { navigation, portfolio, projectsData, socialLinks, videoShowreel } from '../data/portfolio'
import { useModalBehavior } from '../hooks/useModalBehavior'
import { openContactForm } from '../lib/contact'
import { EASE_PREMIUM } from '../lib/motion'
import { openReel } from '../lib/reels'

interface MenuItem {
  id: string
  group: 'Actions' | 'Projects' | 'Sections' | 'Videos'
  label: string
  hint?: string
  keywords?: string
  icon: LucideIcon
  run: () => void
  keepOpen?: boolean
}

// Runs just after the menu closes, once the page can scroll and take focus again.
const afterClose = (action: () => void) => () => { window.setTimeout(action, 60) }
const openLink = (url: string) => { window.open(url, '_blank', 'noopener,noreferrer') }

export function QuickMenu() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [copied, setCopied] = useState(false)
  const [pastHero, setPastHero] = useState(false)
  const listRef = useRef<HTMLDivElement>(null)

  const show = () => {
    setQuery('')
    setActiveIndex(0)
    setOpen(true)
  }
  const close = () => setOpen(false)
  useModalBehavior(open, close)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setQuery('')
        setActiveIndex(0)
        setOpen(true)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  // Stay out of the hero, where the button would cover the tagline.
  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.5)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      window.open(`mailto:${portfolio.email}`, '_self')
    }
  }

  const downloadResume = () => {
    const link = document.createElement('a')
    link.href = portfolio.resumePath
    link.download = ''
    link.click()
  }

  const sections = [...navigation, { id: 'services', label: 'Services' }]
  const items: MenuItem[] = [
    { id: 'message', group: 'Actions', label: 'Send me a message', keywords: 'contact hire form', icon: MessageSquare, run: afterClose(() => openContactForm()) },
    { id: 'resume', group: 'Actions', label: 'Download resume', keywords: 'cv pdf', icon: Download, run: downloadResume },
    { id: 'copy', group: 'Actions', label: copied ? 'Email copied' : 'Copy email address', hint: portfolio.email, keywords: 'mail contact', icon: Copy, run: copyEmail, keepOpen: true },
    ...socialLinks.map((link): MenuItem => ({ id: link.platform, group: 'Actions', label: `Open ${link.label}`, keywords: 'social profile', icon: ArrowUpRight, run: () => openLink(link.url) })),
    ...projectsData.map((project): MenuItem => ({ id: project.id, group: 'Projects', label: project.title, hint: project.subtitle, keywords: project.tech.join(' '), icon: ArrowUpRight, run: () => openLink(project.liveUrl) })),
    ...sections.map((item): MenuItem => ({ id: `go-${item.id}`, group: 'Sections', label: item.label, icon: Hash, run: afterClose(() => document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' })) })),
    ...videoShowreel.map((video, index): MenuItem => ({ id: video.id, group: 'Videos', label: video.title, keywords: 'reel video editing play', icon: Play, run: afterClose(() => openReel(index)) })),
  ]

  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const results = items.filter((item) => {
    const text = `${item.label} ${item.hint ?? ''} ${item.group} ${item.keywords ?? ''}`.toLowerCase()
    return words.every((word) => text.includes(word))
  })

  const choose = (item: MenuItem) => {
    if (!item.keepOpen) close()
    item.run()
  }

  const moveTo = (index: number) => {
    setActiveIndex(index)
    listRef.current?.querySelector(`[data-index="${index}"]`)?.scrollIntoView({ block: 'nearest' })
  }

  const onInputKey = (event: ReactKeyboardEvent) => {
    if (!results.length) return
    if (event.key === 'ArrowDown') { event.preventDefault(); moveTo((activeIndex + 1) % results.length) }
    if (event.key === 'ArrowUp') { event.preventDefault(); moveTo((activeIndex - 1 + results.length) % results.length) }
    if (event.key === 'Enter') { event.preventDefault(); choose(results[activeIndex]) }
  }

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-label="Search this site"
        className={`fixed bottom-5 right-5 z-30 inline-flex h-12 w-12 items-center justify-center gap-2 rounded-full border border-white/20 bg-[#07101d]/85 text-[13px] font-semibold text-[#dcecff] shadow-[0_12px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl transition-all duration-300 hover:border-[#57bfff]/75 hover:bg-[#0a1930] md:h-auto md:w-auto md:px-4 md:py-2.5 ${pastHero ? '' : 'invisible translate-y-3 opacity-0'}`}
      >
        <Search size={18} className="text-[#75c9ff] md:hidden" />
        <Command size={14} className="hidden text-[#75c9ff] md:block" />
        <span className="hidden md:inline">Search</span>
        <kbd className="hidden rounded border border-white/15 bg-white/5 px-1.5 py-0.5 text-[11px] font-medium text-white/70 md:inline">Ctrl K</kbd>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-[60] flex items-start justify-center bg-[#02050b]/80 p-4 pt-[9vh] backdrop-blur-md sm:pt-[14vh]"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Search this site"
              initial={{ opacity: 0, y: -18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.24, ease: EASE_PREMIUM }}
              onClick={(event) => event.stopPropagation()}
              className="glass-panel-premium w-full max-w-xl overflow-hidden rounded-2xl"
            >
              <div className="flex items-center gap-3 border-b border-white/10 px-4 py-2.5 sm:px-5">
                <Search size={18} className="shrink-0 text-[#6bc5ff]" />
                <input
                  autoFocus
                  type="text"
                  role="combobox"
                  aria-expanded="true"
                  aria-controls="quick-results"
                  aria-activedescendant={results.length ? `quick-${activeIndex}` : undefined}
                  aria-label="Search projects, videos and sections"
                  value={query}
                  onChange={(event) => { setQuery(event.target.value); setActiveIndex(0) }}
                  onKeyDown={onInputKey}
                  placeholder="Search projects, videos, sections"
                  className="quick-input h-10 min-w-0 flex-1 bg-transparent text-[16px] text-white placeholder:text-white/45"
                />
                <button type="button" onClick={close} aria-label="Close search" className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white/65 transition hover:bg-white/10 hover:text-white">
                  <X size={18} />
                </button>
              </div>

              <div ref={listRef} id="quick-results" role="listbox" aria-label="Results" className="max-h-[min(56vh,440px)] overflow-y-auto overscroll-contain p-2.5">
                {results.length === 0 && (
                  <p className="px-3 py-8 text-center text-[14px] text-[#a9bad0]">Nothing matches “{query}”. Try “react”, “video” or “contact”.</p>
                )}
                {results.map((item, index) => {
                  const Icon = item.icon
                  const isActive = index === activeIndex
                  return (
                    <div key={item.id}>
                      {item.group !== results[index - 1]?.group && <p className="px-3 pb-1 pt-3 text-[12px] font-semibold text-[#8ba4c2]">{item.group}</p>}
                      <button
                        type="button"
                        id={`quick-${index}`}
                        data-index={index}
                        role="option"
                        aria-selected={isActive}
                        tabIndex={-1}
                        onMouseMove={() => setActiveIndex(index)}
                        onClick={() => choose(item)}
                        className={`flex min-h-11 w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-[14px] font-medium ${isActive ? 'bg-[#168bff]/20 text-white' : 'text-[#d7e3f2]'}`}
                      >
                        <Icon size={16} className="shrink-0 text-[#75c9ff]" />
                        <span className="shrink-0">{item.label}</span>
                        {item.hint && <span className="ml-auto truncate pl-3 text-[12.5px] font-normal text-white/50">{item.hint}</span>}
                      </button>
                    </div>
                  )
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
