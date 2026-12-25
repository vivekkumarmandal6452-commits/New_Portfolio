import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, BriefcaseBusiness, Check, Clapperboard, Code2, X } from 'lucide-react'
import { useState } from 'react'
import { RevealBlock, SectionBadge } from '../components/MotionPrimitives'
import { journeyData, projectsData } from '../data/portfolio'
import { useModalBehavior } from '../hooks/useModalBehavior'
import { EASE_PREMIUM } from '../lib/motion'

const journeyIcons = [Code2, Clapperboard, BriefcaseBusiness]
const journeyAccents = ['#58b5ff', '#c084fc', '#45d39a']

export function ExperienceSection() {
  const [detailsOpen, setDetailsOpen] = useState(false)
  const [activeJourney, setActiveJourney] = useState(0)
  useModalBehavior(detailsOpen, () => setDetailsOpen(false))

  return (
    <section id="experience" className="relative overflow-hidden bg-[#04060a] py-24 sm:py-28 lg:py-32">
      <div className="section-glow-divider absolute inset-x-0 top-0" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(circle at 15% 34%, rgba(34, 126, 255, 0.14), transparent 31%), radial-gradient(circle at 84% 62%, rgba(124, 58, 237, 0.12), transparent 34%)' }} />

      <div className="relative z-10 mx-auto max-w-[1460px] px-5 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-[700px] text-center">
          <RevealBlock><SectionBadge label="Experience" /></RevealBlock>
          <RevealBlock delay={0.08}>
            <h2 className="mt-6 text-[40px] font-extrabold leading-[1.08] tracking-[-0.035em] text-white sm:text-[50px] lg:text-[56px]">My <span className="text-electric">Journey</span></h2>
          </RevealBlock>
          <RevealBlock delay={0.14}>
            <p className="mx-auto mt-4 max-w-[550px] text-[15.5px] leading-[1.7] text-[#b8c4d6] sm:text-[16.5px]">Learning by building, creating, and delivering work that makes an impact.</p>
          </RevealBlock>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3 lg:gap-5">
          {journeyData.map((item, index) => {
            const Icon = journeyIcons[index]
            const accent = journeyAccents[index]

            return (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, y: 28, filter: 'blur(6px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, ease: EASE_PREMIUM, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                onClick={() => { setActiveJourney(index); setDetailsOpen(true) }}
                className="group relative flex min-h-[310px] w-full flex-col overflow-hidden rounded-[26px] border border-white/12 bg-[#07101d]/68 p-6 text-left shadow-[0_18px_42px_rgba(0,0,0,0.28)] backdrop-blur-xl transition-colors hover:border-white/30 sm:min-h-[350px] sm:p-7"
              >
                <div aria-hidden="true" className="absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-20 blur-[34px]" style={{ backgroundColor: accent }} />
                <div className="relative flex items-start justify-between gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06]" style={{ color: accent }}><Icon size={23} strokeWidth={1.8} /></span>
                  <span className="text-[12px] font-bold tracking-[0.16em] text-white/40">0{index + 1}</span>
                </div>

                <div className="relative mt-8">
                  <span className="inline-flex rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.13em] text-[#c7d9ed]">{item.period}</span>
                  <h3 className="mt-4 text-[22px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[24px]">{item.role}</h3>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-[#adbed2]">{item.summary}</p>
                </div>

                <div className="relative mt-auto flex items-center justify-between border-t border-white/10 pt-5 text-[12px] font-semibold text-[#a6d5ff]">
                  <span>View experience</span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/14 bg-white/[0.04] transition-all group-hover:border-white/35 group-hover:bg-white/[0.1]"><ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" /></span>
                </div>
              </motion.button>
            )
          })}
        </div>

        <RevealBlock delay={0.2}>
          <div className="mx-auto mt-7 flex max-w-[680px] flex-wrap items-center justify-center gap-x-7 gap-y-2 text-[12px] font-medium text-[#9fb4cb]">
            <span><strong className="mr-1.5 text-white">3</strong>experience roles</span><span className="hidden h-4 w-px bg-white/15 sm:block" />
            <span><strong className="mr-1.5 text-white">70+</strong>client videos delivered</span><span className="hidden h-4 w-px bg-white/15 sm:block" />
            <span><strong className="mr-1.5 text-white">{projectsData.length}</strong>live web projects</span>
          </div>
        </RevealBlock>
      </div>

      <AnimatePresence>
        {detailsOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDetailsOpen(false)} className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-4">
            <motion.div initial={{ opacity: 0, scale: 0.94, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.94, y: 12 }} transition={{ duration: 0.28, ease: EASE_PREMIUM }} onClick={(event) => event.stopPropagation()} className="glass-panel-premium relative max-h-[calc(100svh-1.5rem)] w-full max-w-2xl overscroll-contain overflow-y-auto rounded-3xl p-5 sm:max-h-[88vh] sm:p-8">
              <button type="button" onClick={() => setDetailsOpen(false)} aria-label="Close journey details" className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/85 transition hover:border-white/50 hover:text-white"><X size={18} /></button>
              <SectionBadge label="Experience Details" />
              <h3 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">{journeyData[activeJourney].role}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#bac7da]">{journeyData[activeJourney].summary}</p>
              <ul className="mt-6 space-y-3">
                {journeyData[activeJourney].highlights.map((highlight) => <li key={highlight} className="flex items-center gap-2.5 text-[14px] text-[#e3ecf8]"><Check size={15} className="shrink-0 text-[#62bbff]" />{highlight}</li>)}
              </ul>
              <div className="mt-7 flex gap-2 border-t border-white/10 pt-5">
                {journeyData.map((item, index) => <button key={item.id} type="button" onClick={() => setActiveJourney(index)} className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${index === activeJourney ? 'bg-[#2f8dff] text-white' : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'}`}>0{index + 1}</button>)}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
