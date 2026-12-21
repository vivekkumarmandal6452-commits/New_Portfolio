import { motion, useScroll, useSpring } from 'framer-motion'
import type { MouseEvent, ReactNode } from 'react'
import { EASE_PREMIUM } from '../lib/motion'

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#1d6fff] via-[#57c7ff] to-[#d9f3ff] shadow-[0_0_14px_rgba(87,199,255,0.85)]"
    />
  )
}

export function SectionBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex rounded-full border border-white/15 bg-white/[0.035] px-4 py-1.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#dce8f8] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl">
      {label}
    </span>
  )
}

interface SpotlightCardProps {
  children: ReactNode
  className?: string
  onClick?: () => void
  role?: string
  tabIndex?: number
}

export function SpotlightCard({
  children,
  className = '',
  onClick,
  role,
  tabIndex,
}: SpotlightCardProps) {
  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
  }

  return (
    <div
      onMouseMove={handleMove}
      onClick={onClick}
      role={role}
      tabIndex={tabIndex}
      className={`spotlight-card ${className}`}
    >
      {children}
    </div>
  )
}

export function RevealBlock({
  children,
  className = '',
  delay = 0,
  y = 24,
}: {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.72, ease: EASE_PREMIUM, delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
