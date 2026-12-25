import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, ExternalLink, Monitor, Smartphone, X } from 'lucide-react'
import { useState } from 'react'
import { siGithub } from 'simple-icons'
import { RevealBlock, SectionBadge } from '../components/MotionPrimitives'
import { projectsData, type ProjectItem } from '../data/portfolio'
import { useModalBehavior } from '../hooks/useModalBehavior'
import { EASE_PREMIUM } from '../lib/motion'

const hostOf = (url: string) => new URL(url).hostname.replace(/^www\./, '')

function BrowserFrame({ project, eager = false }: { project: ProjectItem; eager?: boolean }) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/12 bg-[#0b101b] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
      <div className="flex h-8 items-center gap-1.5 border-b border-white/10 bg-[#101725] px-3" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="ml-2 truncate text-[11px] text-white/50">{hostOf(project.liveUrl)}</span>
      </div>
      <div className="aspect-[16/10] overflow-hidden">
        <img
          src={project.image}
          alt={`${project.title} home page`}
          width={1280}
          height={800}
          loading={eager ? 'eager' : 'lazy'}
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
    </div>
  )
}

function PhoneFrame({ src, title, className = '' }: { src: string; title: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[22px] border-[5px] border-[#0a0f19] bg-[#0a0f19] shadow-[0_24px_50px_rgba(0,0,0,0.6)] ring-1 ring-white/20 ${className}`}>
      <img src={src} alt={`${title} on a phone`} width={480} height={1039} loading="lazy" className="aspect-[390/844] w-full rounded-[17px] object-cover object-top" />
    </div>
  )
}

function FeaturedProject({ project, onOpen }: { project: ProjectItem; onOpen: () => void }) {
  return (
    <RevealBlock>
      <article className="glass-panel-premium group relative grid items-center gap-9 overflow-hidden rounded-[30px] p-5 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-11">
        <div aria-hidden="true" className="absolute inset-0 opacity-30" style={{ background: `radial-gradient(circle at 78% 20%, ${project.accent}, transparent 52%)` }} />
        <div className="relative order-2 lg:order-1 lg:col-span-5">
          <h3 className="text-[28px] font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-[36px]">{project.title}</h3>
          <p className="mt-2 text-[15px] font-medium text-[#9fc9ee]">{project.subtitle}</p>
          <p className="mt-5 text-[15.5px] leading-[1.7] text-[#c0cce0]">{project.description}</p>
          <p className="mt-5 text-[13.5px] leading-[1.7] text-[#93a5bd]">{project.tech.slice(0, 6).join(' · ')}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="cta-pill-blue"><span>Visit live site</span><ArrowUpRight size={16} /></a>
            <button type="button" onClick={onOpen} className="cta-pill-outline"><span>Project details</span></button>
          </div>
        </div>
        <button type="button" onClick={onOpen} aria-label={`Open ${project.title} details`} className="relative order-1 block text-left lg:order-2 lg:col-span-7">
          <BrowserFrame project={project} />
          {project.mobileImage && <PhoneFrame src={project.mobileImage} title={project.title} className="absolute -bottom-3 right-3 w-[21%] max-lg:hidden" />}
        </button>
      </article>
    </RevealBlock>
  )
}

function ProjectModal({ index, onChange, onClose }: { index: number; onChange: (index: number) => void; onClose: () => void }) {
  const [view, setView] = useState<'desktop' | 'mobile'>('desktop')
  const project = projectsData[index]
  const showMobile = view === 'mobile' && Boolean(project.mobileImage)
  const step = (amount: number) => onChange((index + amount + projectsData.length) % projectsData.length)
  useModalBehavior(true, onClose)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-4"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 12 }}
        transition={{ duration: 0.28, ease: EASE_PREMIUM }}
        onClick={(event) => event.stopPropagation()}
        className="glass-panel-premium max-h-[calc(100svh-1.5rem)] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-3xl p-5 sm:max-h-[92vh] sm:p-8"
      >
        <div className="mb-5 flex items-center justify-between gap-3">
          {project.mobileImage ? (
            <div className="flex rounded-full border border-white/12 bg-white/[0.04] p-1" role="group" aria-label="Screenshot size">
              {([['desktop', 'Desktop', Monitor], ['mobile', 'Phone', Smartphone]] as const).map(([id, label, Icon]) => (
                <button key={id} type="button" aria-pressed={view === id} onClick={() => setView(id)} className={`inline-flex h-9 items-center gap-2 rounded-full px-3.5 text-[13px] font-semibold transition-colors ${view === id ? 'bg-white text-[#06101e]' : 'text-white/70 hover:text-white'}`}>
                  <Icon size={15} />{label}
                </button>
              ))}
            </div>
          ) : <span />}
          <button type="button" autoFocus onClick={onClose} aria-label="Close project details" className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/90 transition hover:border-white/50 hover:text-white"><X size={18} /></button>
        </div>

        {showMobile && project.mobileImage
          ? <div className="flex justify-center rounded-2xl bg-white/[0.03] py-6"><PhoneFrame src={project.mobileImage} title={project.title} className="w-[210px]" /></div>
          : <BrowserFrame project={project} eager />}

        <h3 className="mt-7 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">{project.title}</h3>
        <p className="mt-1.5 text-[14.5px] font-medium text-[#9fc9ee]">{project.subtitle}</p>
        <p className="mt-4 text-[15px] leading-[1.7] text-[#c0cce0]">{project.description}</p>
        <ul className="mt-5 space-y-3">
          {project.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-[14.5px] leading-[1.6] text-[#e4edf8]"><Check size={16} className="mt-[4px] shrink-0 text-[#45b8ff]" /><span>{feature}</span></li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((tech) => <span key={tech} className="rounded-full border border-white/14 bg-white/[0.04] px-3 py-1 text-[12.5px] font-medium text-[#cfe4ff]">{tech}</span>)}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
          <div className="flex flex-wrap gap-3">
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="cta-pill-blue"><span>Visit live site</span><ExternalLink size={15} /></a>
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noreferrer" className="cta-pill-outline">
                <svg viewBox="0 0 24 24" className="h-[15px] w-[15px] fill-current" aria-hidden="true"><path d={siGithub.path} /></svg><span>Source code</span>
              </a>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => step(-1)} aria-label="Previous project" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-white/45"><ChevronLeft size={18} /></button>
            <span className="min-w-12 text-center text-[13px] tabular-nums text-[#9fb5ce]">{index + 1} of {projectsData.length}</span>
            <button type="button" onClick={() => step(1)} aria-label="Next project" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-white/45"><ChevronRight size={18} /></button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function ProjectsSection() {
  const [selected, setSelected] = useState<number | null>(null)
  const [featured, ...others] = projectsData

  return (
    <section id="projects" className="relative overflow-hidden bg-[#050810] py-24 sm:py-28 lg:py-32">
      <div className="section-glow-divider absolute inset-x-0 top-0" />
      <div className="relative z-10 mx-auto max-w-[1460px] px-5 sm:px-8 lg:px-14">
        <div className="mb-12 max-w-[680px]">
          <RevealBlock><SectionBadge label="My Projects" /></RevealBlock>
          <RevealBlock delay={0.08}>
            <h2 className="mt-6 text-[38px] font-extrabold leading-[1.08] tracking-[-0.035em] text-white sm:text-[48px] lg:text-[54px]">Featured <span className="text-electric">Projects</span></h2>
          </RevealBlock>
          <RevealBlock delay={0.14}>
            <p className="mt-4 text-[15.5px] leading-[1.7] text-[#b8c4d6] sm:text-[16.5px]">Every one of these is live. Open it, click around and see how it works.</p>
          </RevealBlock>
        </div>

        <FeaturedProject project={featured} onOpen={() => setSelected(0)} />

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {others.map((project, index) => (
            <RevealBlock key={project.id} delay={(index % 2) * 0.08} className="h-full">
              <button
                type="button"
                onClick={() => setSelected(index + 1)}
                className="group relative flex h-full w-full flex-col overflow-hidden rounded-[26px] border border-white/11 bg-[#0a101c] p-4 text-left transition-colors duration-300 hover:border-white/30 sm:p-6"
              >
                <span aria-hidden="true" className="absolute inset-0 opacity-20 transition-opacity duration-500 group-hover:opacity-40" style={{ background: `radial-gradient(circle at 50% 0%, ${project.accent}, transparent 62%)` }} />
                <span className="relative block w-full"><BrowserFrame project={project} /></span>
                <span className="relative mt-6 flex w-full items-end justify-between gap-4 px-1">
                  <span className="min-w-0">
                    <span className="block text-[21px] font-bold tracking-[-0.025em] text-white">{project.title}</span>
                    <span className="mt-1 block text-[14px] text-[#a9b9ce]">{project.subtitle}</span>
                    <span className="mt-3 block text-[13px] text-[#8799b1]">{project.tech.slice(0, 4).join(' · ')}</span>
                  </span>
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/18 text-white transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-[#06101e]"><ArrowRight size={17} /></span>
                </span>
              </button>
            </RevealBlock>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected !== null && <ProjectModal index={selected} onChange={setSelected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  )
}
