import { AnimatePresence, motion } from 'framer-motion'
import { Clapperboard, ExternalLink, Film, Play, X } from 'lucide-react'
import { useState } from 'react'
import { RevealBlock, SectionBadge } from '../components/MotionPrimitives'
import { videoEditingData, videoGalleryUrl, videoShowreel } from '../data/portfolio'
import { EASE_PREMIUM } from '../lib/motion'

export function VideoEditingSection() {
  const [reelOpen, setReelOpen] = useState(false)
  const [activeVideo, setActiveVideo] = useState(0)
  const selectedVideo = videoShowreel[activeVideo]

  return (
    <section
      id="video-editing"
      className="relative overflow-hidden bg-[#060612] py-24 sm:py-28 lg:py-32"
    >
      <div className="section-glow-divider absolute inset-x-0 top-0" />

      {/* Dramatic purple-blue color-graded studio background */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <img
          src="/images/hero-workspace.jpg"
          alt="Video editing studio monitor with sunset preview and timeline"
          className="h-full w-full scale-[1.18] object-cover object-[86%_62%] opacity-85"
          style={{
            filter: 'hue-rotate(28deg) saturate(1.38) contrast(1.08) brightness(0.76)',
          }}
        />

        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #060612 0%, rgba(8,7,24,0.95) 28%, rgba(16,12,48,0.68) 48%, rgba(62,24,132,0.22) 74%, rgba(10,8,28,0.72) 100%)',
          }}
        />

        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(4,6,10,0.88) 0%, rgba(10,6,24,0.12) 22%, rgba(10,6,24,0.12) 78%, rgba(4,6,10,0.92) 100%)',
          }}
        />

        <div className="animate-pulse-glow absolute -right-24 top-1/4 h-[360px] w-[360px] rounded-full bg-purple-600/24 blur-[95px]" />
        <div className="absolute bottom-8 left-[32%] h-[220px] w-[420px] rounded-full bg-blue-600/18 blur-[85px]" />

        <div className="absolute right-8 top-12 hidden flex-col items-end font-serif text-[26px] italic leading-[1.15] tracking-wide text-purple-200/22 sm:right-14 lg:flex">
          <span>Edit</span>
          <span>Create</span>
          <span>Inspire</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto grid max-w-[1460px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-14">
        <div className="lg:col-span-5">
          <RevealBlock>
            <SectionBadge label={videoEditingData.badge} />
          </RevealBlock>

          <RevealBlock delay={0.08}>
            <h2 className="mt-6 text-[38px] font-extrabold leading-[1.06] tracking-[-0.035em] text-white sm:text-[48px] lg:text-[54px]">
              {videoEditingData.titleLineOne}
              <br />
              <span className="bg-gradient-to-r from-[#87d6ff] via-[#53a6ff] to-[#c084fc] bg-clip-text text-transparent">
                {videoEditingData.titleLineTwo}
              </span>
            </h2>
          </RevealBlock>

          <RevealBlock delay={0.14}>
            <p className="mt-4 text-[16px] text-[#c7c2e2] sm:text-[17.5px]">
              {videoEditingData.subtitle}
            </p>
          </RevealBlock>

          <RevealBlock delay={0.22}>
            <button
              type="button"
              onClick={() => setReelOpen(true)}
              className="cta-pill-blue group mt-8"
            >
              <span>Watch Reel</span>
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#031124]/90 text-white transition-transform duration-200 group-hover:scale-110">
                <Play size={11} className="ml-0.5 fill-white" />
              </span>
            </button>
          </RevealBlock>

          <RevealBlock delay={0.28}>
            <div className="mt-10 flex flex-wrap gap-6 border-t border-white/15 pt-6 sm:gap-8">
              {videoEditingData.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-[22px] font-extrabold tracking-tight text-white">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-[12px] text-[#bdbad8]">{stat.label}</p>
                </div>
              ))}
            </div>
          </RevealBlock>
        </div>

        {/* Right Interactive Timeline Preview */}
        <motion.div
          initial={{ opacity: 0, x: 26, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: EASE_PREMIUM }}
          className="relative flex items-center justify-center lg:col-span-7 lg:justify-end"
        >
          <button
            type="button"
            onClick={() => setReelOpen(true)}
            aria-label="Play Video Editing Showreel"
            className="glass-panel-premium group relative w-full max-w-[540px] overflow-hidden rounded-2xl border-purple-300/20 p-3 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#63b8ff]/55 hover:shadow-[0_26px_64px_rgba(0,0,0,0.65),0_0_44px_rgba(124,58,237,0.24)]"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0d0a22]">
              <img
                src="/images/hero-workspace.jpg"
                alt="Showreel preview frame"
                className="h-full w-full scale-[2.05] object-cover object-[79%_48%] transition-transform duration-700 group-hover:scale-[2.15]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080716]/85 via-transparent to-[#080716]/25" />

              {/* Animated Play Button with Subtle Sonar Ring */}
              <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center">
                <span
                  aria-hidden="true"
                  className="animate-pulse-glow absolute inset-0 rounded-full border border-white/35 bg-white/10"
                />
                <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-white/45 bg-white/15 text-white shadow-[0_0_32px_rgba(83,166,255,0.6)] backdrop-blur-md transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#2f8dff]/85">
                  <Play size={24} className="ml-1 fill-white" />
                </span>
              </span>

              <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/60 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                <Film size={12} className="text-[#69c6ff]" />
                <span>2026 Showreel • 4K</span>
              </span>

              {/* Live Animated Audio Equalizer Bars */}
              <div
                aria-hidden="true"
                className="absolute bottom-3 right-3 flex h-4 items-end gap-[3px]"
              >
                <span className="animate-eq-1 h-full w-[3px] origin-bottom rounded-full bg-[#69c6ff]" />
                <span className="animate-eq-2 h-full w-[3px] origin-bottom rounded-full bg-[#a78bfa]" />
                <span className="animate-eq-3 h-full w-[3px] origin-bottom rounded-full bg-[#69c6ff]" />
                <span className="animate-eq-4 h-full w-[3px] origin-bottom rounded-full bg-[#c084fc]" />
              </div>
            </div>

            {/* Animated NLE Timeline Strip */}
            <div className="relative mt-3 overflow-hidden rounded-lg border border-white/10 bg-[#070614] p-2.5">
              <div className="space-y-1.5">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-[28%] rounded-sm bg-gradient-to-r from-cyan-500 to-blue-500" />
                  <span className="h-2.5 w-[22%] rounded-sm bg-gradient-to-r from-purple-500 to-fuchsia-500" />
                  <span className="h-2.5 w-[30%] rounded-sm bg-gradient-to-r from-sky-400 to-indigo-500" />
                  <span className="h-2.5 flex-1 rounded-sm bg-violet-500/70" />
                </div>
                <div className="flex gap-1.5">
                  <span className="h-2 w-[18%] rounded-sm bg-amber-400/80" />
                  <span className="h-2 w-[36%] rounded-sm bg-emerald-400/75" />
                  <span className="h-2 flex-1 rounded-sm bg-pink-500/75" />
                </div>
              </div>
              <motion.div
                aria-hidden="true"
                initial={{ left: '6%' }}
                animate={{ left: '92%' }}
                transition={{ duration: 4.5, ease: 'linear', repeat: Infinity }}
                className="pointer-events-none absolute inset-y-0 w-[2px] bg-[#67d4ff] shadow-[0_0_10px_#67d4ff]"
              />
            </div>
          </button>

          <div className="animate-float-slow pointer-events-none absolute -bottom-5 -right-2 hidden h-14 w-14 items-center justify-center rounded-2xl border border-white/18 bg-[#120d28]/90 text-purple-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_12px_30px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:flex">
            <Clapperboard size={26} strokeWidth={1.8} />
          </div>
        </motion.div>
      </div>

      {/* Showreel Modal */}
      <AnimatePresence>
        {reelOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setReelOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.28, ease: EASE_PREMIUM }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel-premium relative max-h-[calc(100svh-2rem)] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setReelOpen(false)}
                aria-label="Close showreel modal"
                className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/85 transition hover:border-white/50 hover:text-white"
              >
                <X size={18} />
              </button>

              <SectionBadge label="Showreel Preview" />
              <h3 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">
                Video Editing <span className="text-electric">Capabilities</span>
              </h3>
              <p className="mt-2 text-sm text-[#b9c6db]">
                Select a project below to watch it here.
              </p>

              <div className="relative mt-5 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/14 bg-[#04060a] shadow-[0_20px_48px_rgba(0,0,0,0.45)]">
                <iframe
                  key={selectedVideo.id}
                  src={`https://drive.google.com/file/d/${selectedVideo.id}/preview`}
                  title={selectedVideo.title}
                  className="h-full w-full border-0"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-5">
                {videoShowreel.map((video, index) => {
                  const isActive = index === activeVideo

                  return (
                    <button
                      key={video.id}
                      type="button"
                      onClick={() => setActiveVideo(index)}
                      aria-pressed={isActive}
                      className={`group relative overflow-hidden rounded-xl border px-3 py-3 text-left transition-all duration-200 ${
                        isActive
                          ? 'border-[#62c5ff] bg-[#188cf5]/20 shadow-[0_0_20px_rgba(57,166,255,0.2)]'
                          : 'border-white/10 bg-white/[0.035] hover:border-white/30 hover:bg-white/[0.08]'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${isActive ? 'bg-[#62c5ff] text-[#06111e]' : 'bg-white/10 text-white'}`}>
                          <Play size={10} className="ml-0.5 fill-current" />
                        </span>
                        <span className="text-[11px] font-bold text-white">{video.title}</span>
                      </span>
                    </button>
                  )
                })}
              </div>

              <a
                href={videoGalleryUrl}
                target="_blank"
                rel="noreferrer"
                className="group mt-4 inline-flex items-center gap-2 rounded-full border border-[#62c5ff]/45 bg-[#188cf5]/10 px-4 py-2.5 text-xs font-bold text-[#c7ebff] transition hover:-translate-y-0.5 hover:border-[#62c5ff] hover:bg-[#188cf5]/20"
              >
                <span>View all videos in Drive</span>
                <ExternalLink size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {videoEditingData.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-[13px] text-[#e1ebf8]"
                  >
                    <Play size={12} className="shrink-0 fill-[#45b8ff] text-[#45b8ff]" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
