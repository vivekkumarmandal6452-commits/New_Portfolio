import { AnimatePresence, motion } from 'framer-motion'
import { Check, Command, Copy, Download, Mail, Search, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { navigation, portfolio } from '../data/portfolio'
import { EASE_PREMIUM } from '../lib/motion'

export function QuickMenu() {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setOpen(true)
      }
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const goTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setOpen(false)
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      window.location.href = `mailto:${portfolio.email}`
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open quick menu"
        className="fixed bottom-5 right-5 z-30 hidden items-center gap-2 rounded-full border border-white/20 bg-[#07101d]/80 px-3 py-2 text-[12px] font-semibold text-[#dcecff] shadow-[0_12px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-[#57bfff]/75 hover:bg-[#0a1930] md:inline-flex"
      >
        <Command size={14} className="text-[#75c9ff]" />
        <span>Quick menu</span>
        <kbd className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 text-[10px] font-medium text-white/70">Ctrl K</kbd>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[60] flex items-start justify-center bg-[#02050b]/75 p-4 pt-[12vh] backdrop-blur-md sm:pt-[16vh]"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Quick navigation menu"
              initial={{ opacity: 0, y: -18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.24, ease: EASE_PREMIUM }}
              onClick={(event) => event.stopPropagation()}
              className="glass-panel-premium w-full max-w-xl overflow-hidden rounded-2xl"
            >
              <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5 sm:px-5">
                <Search size={18} className="text-[#6bc5ff]" />
                <p className="flex-1 text-sm font-semibold text-white">Navigate anywhere</p>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close quick menu"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-white/65 transition hover:bg-white/10 hover:text-white"
                >
                  <X size={17} />
                </button>
              </div>

              <div className="p-2.5">
                <p className="px-2.5 pb-1.5 pt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#7f9aba]">Sections</p>
                <div className="grid grid-cols-2 gap-1 sm:grid-cols-3">
                  {navigation.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => goTo(item.href)}
                      className="rounded-xl px-3 py-2.5 text-left text-[13px] font-medium text-[#d7e3f2] transition hover:bg-[#168bff]/15 hover:text-white"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <div className="mt-2 border-t border-white/10 pt-2">
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-[13px] font-medium text-[#d7e3f2] transition hover:bg-[#168bff]/15 hover:text-white"
                  >
                    {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} className="text-[#75c9ff]" />}
                    <span className="flex-1">{copied ? 'Email copied' : 'Copy email address'}</span>
                    <Mail size={15} className="text-white/45" />
                  </button>
                  <a
                    href={portfolio.resumePath}
                    download
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-medium text-[#d7e3f2] transition hover:bg-[#168bff]/15 hover:text-white"
                  >
                    <Download size={16} className="text-[#75c9ff]" />
                    <span>Resume</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
