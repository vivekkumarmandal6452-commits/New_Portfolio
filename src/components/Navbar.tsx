import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { navigation, portfolio } from '../data/portfolio'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [activeId, setActiveId] = useState<string>('home')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navigation
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) {
          setActiveId(visible.target.id)
        }
      },
      { rootMargin: '-32% 0px -48% 0px', threshold: [0, 0.25, 0.5] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-0 h-[86px] border-b border-white/10 bg-[#04060a]/85 backdrop-blur-xl transition-opacity duration-300 md:hidden ${scrolled ? 'opacity-100' : 'opacity-0'}`} />
      <div className="relative mx-auto flex h-[86px] max-w-[1460px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-14">
        {/* Brand Wordmark (clean monochrome, no blue dot) */}
        <a
          href="#home"
          onClick={() => setActiveId('home')}
          className="relative z-10 shrink-0 text-[30px] font-extrabold leading-none tracking-[-0.06em] text-white transition-opacity hover:opacity-85"
          aria-label="VK home"
        >
          {portfolio.brand}
          <span className="text-white/90">.</span>
        </a>

        {/* Centered Floating Pill Navigation */}
        <nav
          className={`hidden items-center gap-1 rounded-full border px-3 py-0 backdrop-blur-2xl transition-all duration-300 md:flex ${
            scrolled
              ? 'border-white/20 bg-[#050912]/85 shadow-[0_14px_42px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.1)]'
              : 'border-white/15 bg-[#080c14]/55 shadow-[0_8px_32px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)]'
          }`}
          aria-label="Primary navigation"
        >
          {navigation.map((item) => {
            const isActive = activeId === item.id
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                className={`relative whitespace-nowrap px-4 py-[13px] text-[13.5px] font-medium transition-colors lg:px-5 ${
                  isActive ? 'font-semibold text-white' : 'text-[#c9d3e3] hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="active-nav-underline"
                    transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                    className="nav-active-glow absolute inset-x-3 -bottom-[1px] h-[2px] rounded-full"
                  />
                )}
              </a>
            )
          })}
        </nav>

        {/* Resume Button */}
        <a
          href={portfolio.resumePath}
          download
          className={`hidden shrink-0 items-center gap-2.5 rounded-full border px-5 py-2.5 text-[13.5px] font-medium text-white backdrop-blur-2xl transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4da3ff]/70 hover:bg-[#13253e]/65 hover:shadow-[0_0_22px_rgba(47,141,255,0.3)] md:inline-flex ${
            scrolled
              ? 'border-white/25 bg-[#050912]/82 shadow-[0_10px_28px_rgba(0,0,0,0.5)]'
              : 'border-white/22 bg-[#080c14]/50'
          }`}
        >
          <span>Resume</span>
          <Download size={15} strokeWidth={1.9} />
        </a>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#080c14]/75 text-white backdrop-blur-xl md:hidden"
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            aria-label="Mobile navigation"
            className="relative mx-4 mt-1 flex flex-col gap-1 rounded-2xl border border-white/15 bg-[#070b13]/95 p-3 shadow-2xl backdrop-blur-2xl md:hidden"
          >
            {navigation.map((item) => {
              const isActive = activeId === item.id
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => {
                    setActiveId(item.id)
                    setOpen(false)
                  }}
                  className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#1a4a8a]/35 text-white'
                      : 'text-[#c9d2e0] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              )
            })}
            <a
              href={portfolio.resumePath}
              download
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white"
            >
              <span>Resume</span>
              <Download size={15} />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
