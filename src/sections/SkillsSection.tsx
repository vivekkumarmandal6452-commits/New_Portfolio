import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import {
  siBlender,
  siExpress,
  siFigma,
  siGithub,
  siJavascript,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siReact,
  siSupabase,
  siTailwindcss,
  siTypescript,
} from 'simple-icons'
import { RevealBlock, SectionBadge, SpotlightCard } from '../components/MotionPrimitives'
import { extraSkills, primarySkills, type SkillItem } from '../data/portfolio'
import { EASE_PREMIUM } from '../lib/motion'

const categories = ['All', 'Frontend', 'Backend', 'Editing', 'Tools'] as const
type FilterCategory = (typeof categories)[number]

const simpleIconMap: Record<string, { path: string }> = {
  react: siReact,
  nextjs: siNextdotjs,
  typescript: siTypescript,
  javascript: siJavascript,
  tailwindcss: siTailwindcss,
  nodejs: siNodedotjs,
  express: siExpress,
  mongodb: siMongodb,
  postgresql: siPostgresql,
  supabase: siSupabase,
  github: siGithub,
  figma: siFigma,
  blender: siBlender,
}

function SkillIcon({ skill }: { skill: SkillItem }) {
  if (skill.iconType === 'image' && skill.imageSrc) {
    return (
      <img
        src={skill.imageSrc}
        alt={skill.name}
        className="h-10 w-10 object-contain transition-transform duration-300 group-hover:scale-110 sm:h-11 sm:w-11"
      />
    )
  }

  const icon = simpleIconMap[skill.id]
  if (!icon) return null

  return (
    <svg
      viewBox="0 0 24 24"
      className="h-9 w-9 transition-transform duration-300 group-hover:scale-110 sm:h-10 sm:w-10"
      aria-hidden="true"
    >
      <path d={icon.path} fill={skill.color} />
    </svg>
  )
}

export function SkillsSection() {
  const [showAll, setShowAll] = useState(false)
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('All')

  const filteredSkills =
    activeCategory === 'All'
      ? primarySkills
      : primarySkills.filter((skill) => skill.category === activeCategory)

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#04060a] py-24 sm:py-28 lg:py-32"
    >
      <div className="section-glow-divider absolute inset-x-0 top-0" />

      <div aria-hidden="true" className="subtle-grid-bg pointer-events-none absolute inset-0 opacity-50" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 72% 48%, rgba(40, 134, 255, 0.13), transparent 36%), radial-gradient(circle at 8% 85%, rgba(28, 108, 255, 0.14), transparent 30%)',
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-[1460px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-14">
        {/* Left Copy */}
        <div className="lg:col-span-5">
          <RevealBlock>
            <SectionBadge label="My Skills" />
          </RevealBlock>

          <RevealBlock delay={0.08}>
            <h2 className="mt-6 text-[38px] font-extrabold leading-[1.08] tracking-[-0.035em] text-white sm:text-[46px] lg:text-[52px]">
              My <span className="text-electric">Tech Stack</span>
            </h2>
          </RevealBlock>

          <RevealBlock delay={0.14}>
            <p className="mt-4 max-w-[390px] text-[15.5px] leading-[1.7] text-[#b8c4d6] sm:text-[16.5px]">
              A blend of technologies I work with to build fast, scalable and beautiful solutions.
            </p>
          </RevealBlock>

          {/* Interactive Category Filter Pills */}
          <RevealBlock delay={0.18}>
            <div className="mt-7 flex flex-wrap gap-2">
              {categories.map((cat) => {
                const isActive = activeCategory === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`relative rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
                      isActive ? 'text-white' : 'text-[#9aaac0] hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="skills-filter-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full border border-[#4da3ff]/55 bg-[#15458c]/40 shadow-[0_0_16px_rgba(47,141,255,0.28)]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                )
              })}
            </div>
          </RevealBlock>

          <RevealBlock delay={0.24}>
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="cta-pill-outline group mt-7"
            >
              <span>{showAll ? 'Show Less' : 'View All Skills'}</span>
              <ArrowRight
                size={15}
                className={`transition-transform duration-200 ${
                  showAll ? 'rotate-90' : 'group-hover:translate-x-0.5'
                }`}
              />
            </button>
          </RevealBlock>
        </div>

        {/* Right Animated 4x3 Tech Tile Grid */}
        <div className="lg:col-span-7">
          <motion.div layout className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-4">
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((skill, idx) => (
                <motion.div
                  layout
                  key={skill.id}
                  initial={{ opacity: 0, scale: 0.9, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.88 }}
                  transition={{
                    duration: 0.4,
                    ease: EASE_PREMIUM,
                    delay: Math.min(idx * 0.03, 0.25),
                  }}
                >
                  <SpotlightCard className="glass-panel-premium group flex h-[112px] flex-col items-center justify-center gap-2.5 rounded-2xl p-3 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#55b2ff]/55 hover:shadow-[0_16px_36px_rgba(32,126,255,0.28)] sm:h-[120px]">
                    <SkillIcon skill={skill} />
                    <span className="whitespace-nowrap text-[12.5px] font-medium text-[#d8e3f2] transition-colors group-hover:text-white">
                      {skill.name}
                    </span>
                  </SpotlightCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Expandable Extra Skills Drawer */}
          <AnimatePresence>
            {showAll && (
              <motion.div
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: 'auto', marginTop: 20 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                transition={{ duration: 0.35, ease: EASE_PREMIUM }}
                className="overflow-hidden"
              >
                <div className="glass-panel-premium rounded-2xl p-5">
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#66beff]">
                    Also Experienced With
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {extraSkills.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-[12.5px] font-medium text-[#dce8f8] transition-colors hover:border-[#5fb4ff]/65 hover:text-white"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
