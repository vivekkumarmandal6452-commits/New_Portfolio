import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, Mail } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { HeroStats } from '../components/HeroStats'
import { RoleBadge } from '../components/RoleBadge'
import { ScrollIndicator } from '../components/ScrollIndicator'
import { SocialLinks } from '../components/SocialLinks'
import { portfolio } from '../data/portfolio'
import { EASE_PREMIUM } from '../lib/motion'

const reveal = {
  hidden: { opacity: 0, y: 22, filter: 'blur(7px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.72, ease: EASE_PREMIUM },
  },
}

export function HomeSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.07])
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])
  const reducedMotion = useReducedMotion()

  // The studio shifts slightly against the mouse, which gives the photo depth.
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const depthX = useSpring(pointerX, { stiffness: 60, damping: 20 })
  const depthY = useSpring(pointerY, { stiffness: 60, damping: 20 })
  useEffect(() => {
    if (reducedMotion) return
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || window.scrollY > window.innerHeight) return
      pointerX.set((0.5 - event.clientX / window.innerWidth) * 34)
      pointerY.set((0.5 - event.clientY / window.innerHeight) * 20)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [pointerX, pointerY, reducedMotion])

  const copyOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15])

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#04060a]"
    >
      {/* Full-bleed Studio Workstation Background with Scroll Parallax */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <motion.img
          style={{ x: depthX, y: depthY, scale: 1.05 }}
          src="/images/hero-workspace.webp"
          alt="Developer and video editing dual-monitor studio workstation"
          className="h-full w-full object-cover object-[72%_center] md:object-center"
        />

        {/* Left dark cinematic fade for crisp typography contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(4,6,10,0.9) 0%, rgba(4,6,10,0.74) 26%, rgba(4,6,10,0.34) 41%, rgba(4,6,10,0.06) 56%, rgba(4,6,10,0) 75%)',
          }}
        />

        {/* Top & bottom subtle vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(4,6,10,0.52) 0%, rgba(4,6,10,0.06) 18%, rgba(4,6,10,0) 72%, rgba(4,6,10,0.6) 92%, rgba(4,6,10,0.94) 100%)',
          }}
        />

        {/* Subtle ambient depth glow */}
        <div
          className="animate-pulse-glow absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 18% 58%, rgba(37, 132, 255, 0.12), transparent 34%), radial-gradient(circle at 76% 62%, rgba(30, 124, 255, 0.14), transparent 34%)',
          }}
        />

        <div className="absolute inset-0 bg-[#04060a]/35 sm:hidden" />
      </motion.div>

      {/* Main Hero Content */}
      <motion.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-[1460px] flex-1 items-center px-5 pb-10 pt-[108px] sm:px-8 lg:px-14 lg:pb-12"
      >
        <motion.div
          className="w-full max-w-[600px]"
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.09, delayChildren: 0.08 }}
        >
          {/* Role Pill Badge (no blue dot) */}
          <motion.div variants={reveal} className="mb-8 sm:mb-9">
            <RoleBadge />
          </motion.div>

          {/* Headline Block with Left Electric Blue Vertical Accent Line */}
          <motion.div variants={reveal} className="relative w-fit pl-5 sm:pl-6">
            {/* A timeline playhead crosses the headline once, then rests as the accent line */}
            <motion.span
              aria-hidden="true"
              initial={reducedMotion ? false : { left: '0%', scaleY: 0 }}
              animate={{ left: ['0%', '0%', '100%', '0%'], scaleY: 1 }}
              transition={reducedMotion ? { duration: 0 } : { left: { duration: 2.3, times: [0, 0.12, 0.62, 1], ease: 'easeInOut', delay: 0.35 }, scaleY: { duration: 0.35, delay: 0.3 } }}
              className="absolute bottom-1 top-1 z-10 w-[2.5px] rounded-full"
              style={{
                background: 'linear-gradient(180deg, #9fdcff 0%, #48a2ff 30%, #2b86ff 100%)',
                boxShadow: '0 0 16px rgba(59,156,255,0.85)',
              }}
            >
              <span className="absolute -left-[4.5px] -top-1.5 h-0 w-0 border-x-[6px] border-t-[8px] border-x-transparent border-t-[#9fdcff]" />
            </motion.span>

            <motion.div
              initial={reducedMotion ? false : { clipPath: 'inset(-20% 100% -20% 0%)' }}
              animate={{ clipPath: 'inset(-20% -10% -20% 0%)' }}
              transition={reducedMotion ? { duration: 0 } : { duration: 1.15, ease: 'easeInOut', delay: 0.63 }}
            >
              <p className="mb-1.5 text-[22px] font-normal tracking-[-0.02em] text-[#eef2f7] sm:text-[26px] lg:text-[28px]">
                {portfolio.eyebrow}
              </p>

              <h1 className="text-[39px] font-extrabold leading-[1.06] tracking-[-0.035em] text-white sm:text-[54px] lg:text-[62px]">
                <span className="text-white">{portfolio.headlineWhite} </span>
                <span className="bg-gradient-to-r from-[#67c4ff] via-[#3490ff] to-[#1e74ff] bg-clip-text text-transparent">
                  {portfolio.headlineBlue}
                </span>
              </h1>
            </motion.div>
          </motion.div>

          {/* Description */}
          <motion.p
            variants={reveal}
            className="mt-7 max-w-[460px] text-[17px] font-normal leading-[1.55] text-[#e4e9f2] sm:text-[19px]"
          >
            I build modern{' '}
            <strong className="font-semibold text-[#5ab4ff]">web applications</strong> and
            <br className="hidden sm:inline" /> create stunning{' '}
            <strong className="font-semibold text-[#5ab4ff]">visual stories</strong>.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={reveal}
            className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4"
          >
            <a href={portfolio.projectsAnchor} className="hero-cta-primary group max-[420px]:w-full">
              <span>Explore My Work</span>
              <span className="inline-flex h-[40px] w-[40px] items-center justify-center rounded-full bg-[#05080f] text-white shadow-[0_2px_10px_rgba(0,0,0,0.45)] transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowRight size={18} strokeWidth={2.2} />
              </span>
            </a>

            <a
              href={portfolio.contactAnchor}
              className="inline-flex h-[54px] items-center gap-3 rounded-full border border-white/35 bg-[#070b12]/55 px-7 text-[14px] font-semibold text-white backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4da3ff] hover:bg-[#102038]/65 hover:shadow-[0_0_24px_rgba(47,141,255,0.28)] max-[420px]:w-full max-[420px]:justify-center"
            >
              <span>Let&apos;s Connect</span>
              <Mail size={18} strokeWidth={1.75} className="text-white/95" />
            </a>
          </motion.div>

          {/* Stats Row */}
          <motion.div variants={reveal}>
            <HeroStats />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Bottom Hero Bar */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1460px] grid-cols-1 items-end gap-4 px-5 pb-6 sm:grid-cols-2 sm:px-8 sm:pb-7 md:grid-cols-3 lg:px-14">
        {/* Bottom-left Social Links */}
        <div className="relative z-10 justify-self-center sm:justify-self-start">
          <SocialLinks />
        </div>

        {/* Bottom-center Scroll Indicator */}
        <div className="hidden justify-self-center md:block">
          <ScrollIndicator />
        </div>

        {/* Bottom-right Tagline */}
        <p className="relative z-10 hidden items-center gap-2.5 justify-self-end text-[13px] font-medium tracking-[0.01em] text-[#e7edf5] sm:inline-flex">
          <span>{portfolio.tagline}</span>
          <span className="h-[1px] w-3.5 bg-white/55" />
        </p>
      </div>

      {/* Bottom-right Diagonal Glowing Corner Frame */}
      <div className="pointer-events-none absolute bottom-0 right-0 z-[5] hidden h-[86px] w-[268px] sm:block">
        <svg viewBox="0 0 268 86" className="h-full w-full" fill="none" aria-hidden="true">
          <path d="M0 86 L62 18 L222 18 L268 0 L268 86 Z" fill="rgba(5,9,17,0.52)" />
          <path
            d="M0 86 L62 18 L222 18 L268 0"
            stroke="url(#corner-blue-line)"
            strokeWidth="1.4"
          />
          <defs>
            <linearGradient
              id="corner-blue-line"
              x1="0"
              y1="86"
              x2="268"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="rgba(47,141,255,0)" />
              <stop offset="28%" stopColor="#2f8dff" />
              <stop offset="72%" stopColor="#9ed0ff" />
              <stop offset="100%" stopColor="#ffffff" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  )
}
