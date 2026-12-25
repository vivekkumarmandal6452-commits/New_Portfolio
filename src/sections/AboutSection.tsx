import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Check, Clapperboard, Play, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { siJavascript, siReact, siTypescript } from 'simple-icons'
import { RevealBlock, SectionBadge } from '../components/MotionPrimitives'
import { aboutData } from '../data/portfolio'
import { useModalBehavior } from '../hooks/useModalBehavior'
import { EASE_PREMIUM } from '../lib/motion'

export function AboutSection() {
  const [modalOpen, setModalOpen] = useState(false)
  useModalBehavior(modalOpen, () => setModalOpen(false))
  const stageRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  })
  const stageY = useTransform(scrollYProgress, [0, 1], [28, -28])

  return (
    <section
      id="about"
      ref={stageRef}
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

        {/* Right 3D Pedestal Stage with Scroll Parallax & Floating Tech Tiles */}
        <motion.div
          style={{ y: stageY }}
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: EASE_PREMIUM }}
          className="relative mx-auto flex w-full max-w-[540px] items-center justify-center lg:col-span-6 lg:max-w-none"
        >
          <div className="relative aspect-square w-full max-w-[520px]">
            <div
              aria-hidden="true"
              className="animate-pulse-glow pointer-events-none absolute inset-[8%] rounded-full bg-[#1e88ff]/18 blur-[50px]"
            />

            <img
              src="/images/about-stage.webp"
              loading="lazy"
              alt="Floating developer laptop displaying VS Code emblem on glowing blue pedestal"
              className="h-full w-full rounded-3xl object-cover mix-blend-lighten"
              style={{
                maskImage:
                  'radial-gradient(ellipse at 50% 52%, black 48%, rgba(0,0,0,0.5) 66%, transparent 82%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse at 50% 52%, black 48%, rgba(0,0,0,0.5) 66%, transparent 82%)',
              }}
            />

            {/* Floating React Badge */}
            <motion.div
              whileHover={{ scale: 1.12, y: -4 }}
              className="animate-float-slow absolute left-[10%] top-[10%] flex h-[60px] w-[60px] items-center justify-center rounded-2xl border border-white/15 bg-[#07111e]/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_12px_32px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:h-[68px] sm:w-[68px]"
            >
              <svg viewBox="0 0 24 24" className="h-9 w-9 sm:h-10 sm:w-10" aria-hidden="true">
                <path d={siReact.path} fill="#61DAFB" />
              </svg>
            </motion.div>

            {/* Floating TypeScript Badge */}
            <motion.div
              whileHover={{ scale: 1.12, y: -4 }}
              className="animate-float-reverse absolute left-[44%] top-[2%] flex h-[54px] w-[54px] items-center justify-center rounded-2xl border border-white/15 bg-[#0c1d36]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_12px_30px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:h-[60px] sm:w-[60px]"
            >
              <svg viewBox="0 0 24 24" className="h-8 w-8 sm:h-9 sm:w-9" aria-hidden="true">
                <path d={siTypescript.path} fill="#3178C6" />
              </svg>
            </motion.div>

            {/* Floating JavaScript Badge */}
            <motion.div
              whileHover={{ scale: 1.12, y: -4 }}
              className="animate-float-slow absolute right-[9%] top-[12%] flex h-[56px] w-[56px] items-center justify-center rounded-2xl border border-white/15 bg-[#0d1c0d]/88 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_12px_30px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:h-[64px] sm:w-[64px]"
            >
              <svg viewBox="0 0 24 24" className="h-8 w-8 sm:h-9 sm:w-9" aria-hidden="true">
                <path d={siJavascript.path} fill="#F7DF1E" />
              </svg>
            </motion.div>

            {/* Floating Premiere Pro Badge */}
            <motion.div
              whileHover={{ scale: 1.12, y: -4 }}
              className="animate-float-reverse absolute bottom-[14%] left-[12%] flex h-[56px] w-[56px] items-center justify-center rounded-2xl border border-white/15 bg-[#120d2a]/90 p-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_12px_30px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:h-[64px] sm:w-[64px]"
            >
              <img
                src="/images/technologies/adobe-premiere-pro.svg"
                alt="Adobe Premiere Pro"
                className="h-full w-full object-contain"
              />
            </motion.div>

            {/* Floating After Effects Badge */}
            <motion.div
              whileHover={{ scale: 1.12, y: -4 }}
              className="animate-float-slow absolute bottom-[10%] left-[29%] flex h-[54px] w-[54px] items-center justify-center rounded-2xl border border-white/15 bg-[#0f0c2e]/90 p-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_12px_30px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:h-[60px] sm:w-[60px]"
            >
              <img
                src="/images/technologies/adobe-after-effects.svg"
                alt="Adobe After Effects"
                className="h-full w-full object-contain"
              />
            </motion.div>

            {/* Floating Clapperboard Badge */}
            <motion.div
              whileHover={{ scale: 1.12, y: -4 }}
              className="animate-float-slow absolute right-[4%] top-[44%] flex h-[54px] w-[54px] items-center justify-center rounded-2xl border border-white/20 bg-[#0c111d]/88 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_12px_28px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:h-[60px] sm:w-[60px]"
            >
              <Clapperboard size={25} strokeWidth={1.8} />
            </motion.div>

            {/* Floating Video Play Slate */}
            <motion.div
              whileHover={{ scale: 1.1, y: -4 }}
              className="animate-float-reverse absolute bottom-[12%] right-[10%] flex h-[56px] w-[72px] items-center justify-center rounded-2xl border border-white/18 bg-[#0b101d]/90 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_12px_30px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:h-[62px] sm:w-[78px]"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/12">
                <Play size={16} className="ml-0.5 fill-white text-white" />
              </span>
            </motion.div>
          </div>
        </motion.div>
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
