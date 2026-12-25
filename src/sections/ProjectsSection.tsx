import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, BookOpen, Check, ChevronLeft, ChevronRight, ExternalLink, GraduationCap, LayoutDashboard, ShoppingBag, ShoppingCart, Sprout, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { siGithub } from 'simple-icons'
import { RevealBlock, SectionBadge, SpotlightCard } from '../components/MotionPrimitives'
import { projectsData, type ProjectItem } from '../data/portfolio'
import { EASE_PREMIUM } from '../lib/motion'

function FarmFusionPreview() {
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-gradient-to-br from-[#ecfdf3] via-[#f7fee7] to-[#bbf7d0] text-[#153b22]">
      <div className="flex h-6 shrink-0 items-center justify-between border-b border-emerald-900/10 bg-white/75 px-2.5">
        <div className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        </div>
        <span className="rounded bg-emerald-50 px-2 py-0.5 text-[7px] font-semibold tracking-wider text-emerald-800">
          farmfusion.market
        </span>
        <span className="w-4" />
      </div>

      <div className="flex items-center justify-between px-3.5 pt-2.5">
        <div className="flex items-center gap-1.5">
          <span className="flex h-4 w-4 items-center justify-center rounded bg-emerald-600 text-white">
            <Sprout size={9} strokeWidth={2.5} />
          </span>
          <span className="text-[11px] font-extrabold tracking-tight text-emerald-950">FARM FUSION</span>
        </div>
        <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[7px] font-semibold text-white">
          Explore Market
        </span>
      </div>

      <div className="mt-2.5 grid flex-1 grid-cols-2 gap-2 px-3 pb-3">
        <div className="flex flex-col justify-between rounded-lg border border-emerald-200/80 bg-white/95 p-2 shadow-sm">
          <div>
            <p className="text-[6.5px] font-bold uppercase tracking-wider text-emerald-600">
              Fresh today
            </p>
            <p className="mt-0.5 text-[9.5px] font-extrabold text-emerald-950">From local farms</p>
          </div>
          <div className="space-y-1">
            <div className="h-1.5 w-full rounded-full bg-emerald-100">
              <div className="h-full w-3/4 rounded-full bg-emerald-500" />
            </div>
            <div className="flex gap-1">
              <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[6px] font-bold text-emerald-800">
                Vegetables
              </span>
              <span className="rounded bg-emerald-600 px-1.5 py-0.5 text-[6px] font-bold text-white">
                Grains
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-lg bg-gradient-to-br from-emerald-700 to-green-950 p-2 text-white shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[6.5px] font-semibold text-emerald-100">Marketplace</span>
            <span className="h-2 w-2 rounded-full bg-lime-300" />
          </div>
          <div className="grid grid-cols-5 gap-0.5 text-center text-[6px] font-semibold">
            {['Tomato', 'Rice', 'Corn', 'Beans', 'Mango', 'Wheat', 'Onion', 'Apple', 'Milk', 'Seeds'].map((d, i) => (
              <span
                key={d}
                className={`rounded py-0.5 ${
                  i === 4 ? 'bg-lime-300 font-extrabold text-emerald-950' : 'bg-white/10 text-white/85'
                }`}
              >
                {d}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function EcommercePreview() {
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-white text-[#111827]">
      <div className="flex h-6 shrink-0 items-center justify-between border-b border-gray-200 bg-gray-50 px-2.5">
        <div className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        </div>
        <span className="rounded bg-rose-50 px-2 py-0.5 text-[7px] font-semibold text-rose-700">
          cara-store.shop
        </span>
        <span className="w-4" />
      </div>

      <div className="flex items-center justify-between bg-[#dc2626] px-3 py-1.5 text-white">
        <span className="text-[10.5px] font-extrabold tracking-tight">Cara.</span>
        <div className="flex items-center gap-2 text-[6.5px] font-semibold opacity-95">
          <span>Shop</span>
          <span>New</span>
          <ShoppingCart size={9} />
        </div>
      </div>

      <div className="flex flex-1 items-center justify-between gap-2 bg-gradient-to-r from-[#fff5f5] via-white to-[#fee2e2] px-3.5 py-2">
        <div className="max-w-[58%]">
          <span className="inline-block rounded bg-[#dc2626] px-1.5 py-0.5 text-[6px] font-bold uppercase text-white">
            Mega Sale
          </span>
          <p className="mt-1 text-[11px] font-extrabold leading-tight text-[#111827]">
            Ecommerce Store
          </p>
          <p className="mt-0.5 text-[7px] text-gray-600">Responsive shopping made simple</p>
          <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-[#111827] px-2 py-0.5 text-[6.5px] font-semibold text-white">
            <ShoppingBag size={7} /> Shop Now
          </span>
        </div>

        <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-gradient-to-br from-[#ef4444] to-[#991b1b] text-white shadow-lg">
          <ShoppingCart size={28} strokeWidth={2} />
          <span className="mt-0.5 text-[6px] font-bold uppercase tracking-wider">Up to 60%</span>
        </div>
      </div>
    </div>
  )
}

function SvietPreview() {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-[#f8fbff] text-slate-900">
      <div className="flex h-6 items-center justify-between border-b border-slate-200 bg-white px-2.5">
        <div className="flex gap-1"><span className="h-1.5 w-1.5 rounded-full bg-rose-400" /><span className="h-1.5 w-1.5 rounded-full bg-amber-400" /><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /></div>
        <span className="text-[7px] font-semibold tracking-wider text-blue-700">SVIET CSE PORTAL</span><span className="w-4" />
      </div>
      <div className="flex items-center justify-between bg-white px-3.5 pt-2.5"><div className="flex items-center gap-1.5"><span className="flex h-5 w-5 items-center justify-center rounded bg-blue-600 text-white"><GraduationCap size={12} /></span><span className="text-[10px] font-extrabold tracking-wider">CSE DEPARTMENT</span></div><span className="text-[7px] font-bold text-blue-600">STUDENT PORTAL</span></div>
      <div className="m-3 grid flex-1 grid-cols-3 gap-2">
        {[['Notice Board', LayoutDashboard], ['Study Material', BookOpen], ['Student Login', GraduationCap]].map(([label, Icon]) => {
          const FeatureIcon = Icon as typeof LayoutDashboard
          return <div key={label as string} className="flex flex-col items-center justify-center rounded-lg border border-blue-100 bg-white p-1 text-center shadow-sm"><FeatureIcon size={15} className="text-blue-600" /><span className="mt-1 text-[6px] font-bold text-slate-700">{label as string}</span></div>
        })}
      </div>
    </div>
  )
}

function AmbitionPreview() {
  return <div className="flex h-full w-full flex-col overflow-hidden bg-gradient-to-br from-violet-950 via-violet-800 to-fuchsia-700 text-white"><div className="flex h-6 items-center justify-between border-b border-white/15 bg-black/10 px-2.5"><span className="text-[7px] font-semibold tracking-wider">AMBITION ACADEMY</span><span className="rounded bg-white/15 px-1.5 py-0.5 text-[6px]">LEARN</span></div><div className="flex flex-1 items-center justify-between gap-3 px-4"><div><p className="text-[7px] font-semibold text-violet-200">ONLINE LEARNING</p><p className="mt-1 text-[14px] font-extrabold leading-tight">Learn. Achieve.<br />Go Beyond.</p><span className="mt-2 inline-block rounded-full bg-white px-2 py-1 text-[6px] font-bold text-violet-800">Explore Courses</span></div><div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/25 bg-white/10"><GraduationCap size={31} className="text-violet-100" /></div></div></div>
}

function VidyapuriPreview() {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-[#f8fcf8] text-[#12372a]">
      <div className="flex h-6 shrink-0 items-center justify-between border-b border-emerald-950/10 bg-white px-2.5">
        <div className="flex gap-1"><span className="h-1.5 w-1.5 rounded-full bg-rose-400" /><span className="h-1.5 w-1.5 rounded-full bg-amber-400" /><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /></div>
        <span className="text-[6.5px] font-semibold tracking-wider text-emerald-800">VIDYAPURI WELFARE SOCIETY</span><span className="w-4" />
      </div>
      <div className="flex items-center justify-between bg-white px-3.5 py-2">
        <div><span className="text-[9px] font-extrabold tracking-tight">Vidyapuri Welfare Society</span><p className="text-[5.5px] text-emerald-800">Lalgutuwa, Ranchi</p></div>
        <span className="rounded-md bg-[#0b593d] px-2 py-1 text-[6px] font-bold text-white">Join us</span>
      </div>
      <div className="relative flex flex-1 flex-col justify-between overflow-hidden bg-gradient-to-br from-[#063f2e] via-[#0a6847] to-[#15975d] p-3.5 text-white">
        <div className="absolute -right-6 -top-7 h-24 w-24 rounded-full border-[14px] border-[#f4bd3c]/90 opacity-90" />
        <div className="relative"><p className="text-[6px] font-semibold uppercase tracking-[0.16em] text-[#f8d274]">Sports · Service · Togetherness</p><p className="mt-1.5 text-[15px] font-extrabold leading-tight">Building Community.<br />Inspiring Excellence.</p><p className="mt-1 text-[6.5px] text-emerald-50/90">Website · Member App · Admin Panel</p></div>
        <div className="relative grid grid-cols-3 gap-1.5 text-center">
          {['QR ID card', '9 roles', '15 admin pages'].map((item) => <span key={item} className="rounded-md bg-white/12 px-1 py-1.5 text-[5.5px] font-semibold text-white/95">{item}</span>)}
        </div>
      </div>
    </div>
  )
}

function ProjectPreview({ project }: { project: ProjectItem }) {
  if (project.id === 'farm-fusion') return <FarmFusionPreview />
  if (project.id === 'cara-ecommerce') return <EcommercePreview />
  if (project.id === 'sviet-cse') return <SvietPreview />
  if (project.id === 'ambition-academy') return <AmbitionPreview />
  if (project.id === 'vidyapuri-welfare-society') return <VidyapuriPreview />
  return (
    <img
      src={project.image}
      alt={project.title}
      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
    />
  )
}

export function ProjectsSection() {
  const [selected, setSelected] = useState<ProjectItem | null>(null)
  const [activeProject, setActiveProject] = useState(0)
  const [isCarouselPaused, setIsCarouselPaused] = useState(false)
  const trackRef = useRef<HTMLDivElement>(null)

  const goToProject = (index: number) => {
    const card = trackRef.current?.children.item(index) as HTMLElement | null
    card?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
    setActiveProject(index)
  }

  useEffect(() => {
    if (isCarouselPaused || selected) return

    const timer = window.setInterval(() => {
      const nextIndex = (activeProject + 1) % projectsData.length
      goToProject(nextIndex)
    }, 4200)

    return () => window.clearInterval(timer)
  }, [activeProject, isCarouselPaused, selected])

  const scrollProjects = (direction: 'next' | 'previous') => {
    const track = trackRef.current
    if (!track) return

    const nextIndex = direction === 'next'
      ? (activeProject + 1) % projectsData.length
      : (activeProject - 1 + projectsData.length) % projectsData.length
    goToProject(nextIndex)
  }

  const handleProjectScroll = () => {
    const track = trackRef.current
    if (!track) return

    const trackCenter = track.scrollLeft + track.clientWidth / 2
    const closestIndex = Array.from(track.children).reduce(
      (closest, card, index) => {
        const element = card as HTMLElement
        const distance = Math.abs(element.offsetLeft + element.offsetWidth / 2 - trackCenter)
        return distance < closest.distance ? { index, distance } : closest
      },
      { index: 0, distance: Number.POSITIVE_INFINITY },
    ).index

    setActiveProject(closestIndex)
  }

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#050810] py-24 sm:py-28 lg:py-32"
    >
      <div className="section-glow-divider absolute inset-x-0 top-0" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 60% 30%, rgba(36, 130, 255, 0.12), transparent 36%), radial-gradient(circle at 92% 75%, rgba(124, 58, 237, 0.1), transparent 30%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1460px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <RevealBlock>
              <SectionBadge label="My Projects" />
            </RevealBlock>

            <RevealBlock delay={0.08}>
              <h2 className="mt-6 text-[38px] font-extrabold leading-[1.08] tracking-[-0.035em] text-white sm:text-[46px] lg:text-[50px]">
                Featured <span className="text-electric">Projects</span>
              </h2>
            </RevealBlock>

            <RevealBlock delay={0.14}>
              <p className="mt-4 max-w-[330px] text-[15.5px] leading-[1.7] text-[#b8c4d6]">
                Some of the projects I&apos;ve built with passion and dedication.
              </p>
            </RevealBlock>

            <RevealBlock delay={0.22}>
              <p className="mt-8 text-[12px] font-semibold uppercase tracking-[0.15em] text-[#77bbff]">
                Swipe or use the controls to explore
              </p>
            </RevealBlock>
          </div>

          <div className="min-w-0 lg:col-span-8">
            <div className="mb-5 flex items-center justify-between gap-4 px-1">
              <div className="flex items-center gap-2.5" aria-label="Project carousel progress">
                {projectsData.map((project, index) => (
                  <button
                    key={project.id}
                    type="button"
                    aria-label={`Go to ${project.title}`}
                    onClick={() => {
                      goToProject(index)
                    }}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      index === activeProject ? 'w-9 bg-[#66b9ff] shadow-[0_0_12px_rgba(91,181,255,0.8)]' : 'w-2 bg-white/20 hover:bg-white/50'
                    }`}
                  />
                ))}
                <span className="ml-2 text-[11px] font-semibold tabular-nums text-[#9fb5ce]">
                  0{activeProject + 1} / 0{projectsData.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button type="button" onClick={() => scrollProjects('previous')} aria-label="Previous project" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition hover:border-[#5bb5ff]/70 hover:bg-[#173b70]/45">
                  <ChevronLeft size={18} />
                </button>
                <button type="button" onClick={() => scrollProjects('next')} aria-label="Next project" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#58b4ff]/45 bg-[#1b65c8]/30 text-white shadow-[0_0_20px_rgba(45,134,255,0.18)] transition hover:border-[#8dd0ff] hover:bg-[#2378e6]/55">
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            <div
              ref={trackRef}
              onScroll={handleProjectScroll}
              onMouseEnter={() => setIsCarouselPaused(true)}
              onMouseLeave={() => setIsCarouselPaused(false)}
              onTouchStart={() => setIsCarouselPaused(true)}
              onTouchEnd={() => setIsCarouselPaused(false)}
              className="-mx-5 flex snap-x snap-mandatory touch-pan-x gap-5 overflow-x-auto overscroll-x-contain px-5 pb-5 pt-1 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:-mx-0 lg:px-1 [&::-webkit-scrollbar]:hidden"
            >
            {projectsData.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 28, filter: 'blur(6px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, ease: EASE_PREMIUM, delay: idx * 0.1 }}
                className="w-[min(84vw,350px)] shrink-0 snap-center sm:w-[365px] lg:w-[390px]"
              >
                <SpotlightCard
                  onClick={() => {
                    setActiveProject(idx)
                    setSelected(project)
                  }}
                  role="button"
                  tabIndex={0}
                  className={`glass-panel-premium group flex h-[310px] cursor-pointer flex-col rounded-[22px] p-3.5 transition-all duration-300 hover:-translate-y-2 hover:border-[#58b4ff]/55 hover:shadow-[0_22px_48px_rgba(32,126,255,0.26)] sm:h-[330px] ${
                    idx === activeProject ? 'border-[#4da3ff]/40 shadow-[0_18px_42px_rgba(33,126,255,0.16)]' : ''
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0b101b]">
                    <ProjectPreview project={project} />
                    {/* Subtle diagonal hover gloss sheen */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/18 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                    />
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 px-1 pb-1">
                    <div className="min-w-0">
                      <h3 className="truncate text-[17px] font-bold tracking-[-0.02em] text-white transition-colors group-hover:text-[#7ac7ff]">
                        {project.title}
                      </h3>
                      <p className="mt-0.5 truncate text-[12.5px] text-[#9fb0c7]">
                        {project.subtitle}
                      </p>
                    </div>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/18 bg-white/[0.04] text-[#cfe4ff] transition-all duration-250 group-hover:border-[#6cc4ff] group-hover:bg-[#1b74ff] group-hover:text-white group-hover:shadow-[0_0_18px_rgba(47,141,255,0.65)]">
                      <ArrowRight
                        size={15}
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Project Details Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.28, ease: EASE_PREMIUM }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel-premium relative max-h-[calc(100svh-1.5rem)] w-full max-w-2xl overscroll-contain overflow-y-auto rounded-3xl p-5 sm:max-h-[90vh] sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project modal"
                className="absolute right-5 top-5 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white/90 backdrop-blur transition hover:border-white/50 hover:text-white"
              >
                <X size={18} />
              </button>

              <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0b101b]">
                <ProjectPreview project={selected} />
              </div>

              <div className="mt-6">
                <SectionBadge label={selected.subtitle} />
                <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  {selected.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#c0cce0]">
                  {selected.description}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {selected.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2.5 text-[14px] text-[#e4edf8]">
                      <Check size={16} className="shrink-0 text-[#45b8ff]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {selected.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/14 bg-white/[0.04] px-3 py-1 text-[12px] font-medium text-[#cfe4ff]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={selected.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="cta-pill-blue"
                    >
                      <span>Live Demo</span>
                      <ExternalLink size={15} />
                    </a>
                    {selected.repoUrl && (
                      <a
                        href={selected.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="cta-pill-outline"
                      >
                        <svg viewBox="0 0 24 24" className="h-[15px] w-[15px] fill-current" aria-hidden="true">
                          <path d={siGithub.path} />
                        </svg>
                        <span>Source Code</span>
                      </a>
                    )}
                  </div>

                  <div className="flex gap-1.5">
                    {projectsData.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setSelected(p)}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                          p.id === selected.id
                            ? 'bg-[#2f8dff] text-white'
                            : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        {p.title.split(' ')[0]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
