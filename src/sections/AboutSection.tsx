import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, X } from 'lucide-react'
import { useState } from 'react'
import { DeviceStage } from '../components/DeviceStage'
import { RevealBlock, SectionBadge } from '../components/MotionPrimitives'
import { aboutData } from '../data/portfolio'
import { useModalBehavior } from '../hooks/useModalBehavior'
import { EASE_PREMIUM } from '../lib/motion'

export function AboutSection() {
  const [modalOpen, setModalOpen] = useState(false)
  useModalBehavior(modalOpen, () => setModalOpen(false))

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#04060a] py-24 sm:py-28 lg:py-32"
    >
      <div className="section-glow-divider absolute inset-x-0 top-0" />

      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 74% 52%, rgba(36, 132, 255, 0.15), transparent 36%), radial-gradient(circle at 12% 30%, rgba(28, 108, 255, 0.08), transparent 34%)',
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-[1460px] grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-14">
        {/* Left Content */}
        <div className="lg:col-span-6">
          <RevealBlock>
            <SectionBadge label={aboutData.badge} />
          </RevealBlock>

          <RevealBlock delay={0.08}>
            <h2 className="mt-6 text-[40px] font-extrabold leading-[1.08] tracking-[-0.035em] text-white sm:text-[50px] lg:text-[56px]">
              {aboutData.titleWhite}{' '}
              <span className="text-electric">{aboutData.titleBlue}</span>
            </h2>
          </RevealBlock>

          <RevealBlock delay={0.14}>
            <p className="mt-3 text-[22px] font-bold leading-[1.3] tracking-[-0.02em] text-white sm:text-[26px]">
              {aboutData.subtitlePrefix}{' '}
              <span className="text-[#4ebaff]">{aboutData.subtitleHighlightOne}</span>
              <br />
              <span className="text-white/90">&amp; </span>
              <span className="text-[#4ebaff]">{aboutData.subtitleHighlightTwo}</span>
            </p>
          </RevealBlock>

          <RevealBlock delay={0.2}>
            <p className="mt-5 max-w-[500px] text-[15.5px] leading-[1.72] text-[#b8c4d6] sm:text-[16.5px]">
              {aboutData.description}
            </p>
          </RevealBlock>

          {/* Clean Refined Highlights */}
          <ul className="mt-7 space-y-3">
            {aboutData.highlights.map((item, idx) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, x: -16, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, ease: EASE_PREMIUM, delay: 0.22 + idx * 0.08 }}
                className="group flex items-center gap-3.5 text-[15px] font-medium text-[#e7eef8] sm:text-[16px]"
              >
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.05] text-[#64c2ff] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-colors group-hover:border-[#4da3ff]/60 group-hover:bg-[#1a56b0]/25">
                  <Check size={13} strokeWidth={2.8} />
                </span>
                <span className="transition-colors group-hover:text-white">{item}</span>
              </motion.li>
            ))}
          </ul>

          <RevealBlock delay={0.4}>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="cta-pill-blue group mt-9"
            >
              <span>Learn More</span>
              <ArrowRight
                size={16}
                strokeWidth={2.4}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </button>
          </RevealBlock>
        </div>

        <div className="mx-auto w-full max-w-[640px] lg:col-span-6 lg:max-w-none">
          <DeviceStage />
        </div>
      </div>

      {/* Interactive Extended Bio Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.28, ease: EASE_PREMIUM }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel-premium relative w-full max-w-xl rounded-3xl p-7 sm:p-9"
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition hover:border-white/40 hover:text-white"
              >
                <X size={18} />
              </button>

              <SectionBadge label="More About Me" />
              <h3 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Developer Mindset. <span className="text-electric">Creator Eye.</span>
              </h3>
              <div className="mt-5 space-y-4 text-[15px] leading-[1.75] text-[#c3cedf]">
                {aboutData.extendedBio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#projects" onClick={() => setModalOpen(false)} className="cta-pill-blue">
                  <span>See My Projects</span>
                  <ArrowRight size={15} />
                </a>
                <a href="#contact" onClick={() => setModalOpen(false)} className="cta-pill-outline">
                  <span>Get in Touch</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
