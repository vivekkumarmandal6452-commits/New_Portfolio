import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, ExternalLink, Play, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { RevealBlock, SectionBadge } from '../components/MotionPrimitives'
import { videoEditingData, videoGalleryUrl, videoShowreel } from '../data/portfolio'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { useModalBehavior } from '../hooks/useModalBehavior'
import { openContactForm } from '../lib/contact'
import { EASE_PREMIUM } from '../lib/motion'
import { onOpenReel } from '../lib/reels'

function ReelPlayer({ index, onChange, onClose }: { index: number; onChange: (index: number) => void; onClose: () => void }) {
  const video = videoShowreel[index]
  const step = (amount: number) => onChange((index + amount + videoShowreel.length) % videoShowreel.length)
  useModalBehavior(true, onClose)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 backdrop-blur-md"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={video.title}
        initial={{ opacity: 0, scale: 0.96, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 12 }}
        transition={{ duration: 0.28, ease: EASE_PREMIUM }}
        onClick={(event) => event.stopPropagation()}
        className="w-[min(92vw,calc((100svh-9rem)*0.5625))]"
      >
        <div className="mb-3 flex items-center justify-between">
          <p className="text-[15px] font-semibold text-white">{video.title}</p>
          <button type="button" autoFocus onClick={onClose} aria-label="Close video" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition hover:border-white/60"><X size={18} /></button>
        </div>
        <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl border border-white/14 bg-[#0b0b14]">
          <img src={video.poster} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30 blur-md" />
          <iframe key={video.id} src={`https://drive.google.com/file/d/${video.id}/preview`} title={video.title} className="relative h-full w-full border-0" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
        </div>
        <div className="mt-3 flex items-center justify-between">
          <button type="button" onClick={() => step(-1)} aria-label="Previous video" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-white/60"><ChevronLeft size={18} /></button>
          <span className="text-[13px] tabular-nums text-white/65">{index + 1} of {videoShowreel.length}</span>
          <button type="button" onClick={() => step(1)} aria-label="Next video" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-white/60"><ChevronRight size={18} /></button>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function VideoEditingSection() {
  const [active, setActive] = useState<number | null>(null)
  const curved = useMediaQuery('(min-width: 1024px) and (prefers-reduced-motion: no-preference)')
  useEffect(() => onOpenReel(setActive), [])

  return (
    <section id="video-editing" className="relative overflow-hidden bg-[#070614] py-24 sm:py-28 lg:py-32">
      <div className="section-glow-divider absolute inset-x-0 top-0" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(circle at 80% 10%, rgba(124, 58, 237, 0.2), transparent 42%), radial-gradient(circle at 10% 90%, rgba(37, 99, 235, 0.16), transparent 40%)' }} />

      <div className="relative z-10 mx-auto max-w-[1460px] px-5 sm:px-8 lg:px-14">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <RevealBlock><SectionBadge label={videoEditingData.badge} /></RevealBlock>
            <RevealBlock delay={0.08}>
              <h2 className="mt-6 text-[38px] font-extrabold leading-[1.06] tracking-[-0.035em] text-white sm:text-[50px] lg:text-[58px]">
                {videoEditingData.titleLineOne}{' '}
                <span className="bg-gradient-to-r from-[#87d6ff] via-[#53a6ff] to-[#c084fc] bg-clip-text text-transparent">{videoEditingData.titleLineTwo}</span>
              </h2>
            </RevealBlock>
            <RevealBlock delay={0.14}><p className="mt-4 text-[16px] text-[#c7c2e2] sm:text-[17.5px]">{videoEditingData.subtitle}</p></RevealBlock>
          </div>
          <RevealBlock delay={0.18} className="lg:col-span-5">
            <dl className="grid grid-cols-3 gap-x-4 sm:flex sm:gap-x-9 lg:justify-end">
              {videoEditingData.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-0.5 text-[13px] text-[#bdbad8]">{stat.label}</dt>
                  <dd className="text-[26px] font-extrabold tracking-tight text-white">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </RevealBlock>
        </div>

        <div className="-mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible lg:px-0 lg:[perspective:1300px] [&::-webkit-scrollbar]:hidden">
          {videoShowreel.map((video, index) => {
            const fromCenter = index - (videoShowreel.length - 1) / 2
            const pose = curved ? { rotateY: fromCenter * -13, z: Math.abs(fromCenter) * 22 - 40 } : { rotateY: 0, z: 0 }
            return (
            <motion.button
              key={video.id}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Play ${video.title}`}
              initial={{ opacity: 0, y: 40, rotateY: 0, z: curved ? -260 : 0 }}
              whileInView={{ opacity: 1, y: 0, ...pose }}
              whileHover={curved ? { rotateY: 0, z: 50, transition: { duration: 0.35, ease: EASE_PREMIUM } } : undefined}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, ease: EASE_PREMIUM, delay: index * 0.07 }}
              className="group relative aspect-[9/16] w-[62vw] max-w-[270px] shrink-0 snap-center overflow-hidden rounded-[22px] border border-white/12 bg-[#0d0a22] lg:w-auto lg:max-w-none"
            >
              <img src={video.poster} alt="" width={540} height={960} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-transparent" />
              <span className="absolute inset-x-4 bottom-4 flex items-center justify-between text-[14px] font-semibold text-white">
                <span>{video.title}</span>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/20 backdrop-blur-md transition-colors duration-300 group-hover:bg-white group-hover:text-[#070614]"><Play size={16} className="ml-0.5 fill-current" /></span>
              </span>
            </motion.button>
            )
          })}
        </div>

        <RevealBlock delay={0.1}>
          <div className="mt-10 flex flex-col justify-between gap-8 border-t border-white/12 pt-8 lg:flex-row lg:items-center">
            <ul className="grid gap-x-10 gap-y-2.5 text-[14.5px] text-[#d5d1ea] sm:grid-cols-2">
              {videoEditingData.capabilities.map((capability) => <li key={capability}>{capability}</li>)}
            </ul>
            <div className="flex shrink-0 flex-wrap gap-3">
              <button type="button" onClick={() => openContactForm('Video editing')} className="cta-pill-blue"><span>Get a video edited</span></button>
              <a href={videoGalleryUrl} target="_blank" rel="noreferrer" className="cta-pill-outline"><span>All videos in Drive</span><ExternalLink size={14} /></a>
            </div>
          </div>
        </RevealBlock>
      </div>

      <AnimatePresence>
        {active !== null && <ReelPlayer index={active} onChange={setActive} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  )
}
