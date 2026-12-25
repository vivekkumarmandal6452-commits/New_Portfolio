import { useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { siNextdotjs, siReact, siTypescript } from 'simple-icons'
import { projectsData, videoShowreel } from '../data/portfolio'

const tiles = [
  { background: '#0a1626', path: siReact.path, color: '#61DAFB' },
  { background: '#0c0c0f', path: siNextdotjs.path, color: '#ffffff' },
  { background: '#ffffff', path: siTypescript.path, color: '#3178C6' },
  { background: '#00005b', image: '/images/technologies/adobe-premiere-pro.svg' },
  { background: '#00005b', image: '/images/technologies/adobe-after-effects.svg' },
]

/** Live 3D laptop and phone showing the real projects and reels. Falls back to a still image. */
export function DeviceStage() {
  const hostRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading')
  const reducedMotion = useReducedMotion() ?? false

  useEffect(() => {
    const host = hostRef.current
    const canvas = canvasRef.current
    if (!host || !canvas) return
    let cancelled = false
    let dispose: (() => void) | undefined

    // three.js is only downloaded when the visitor gets close to this section.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      import('../three/deviceScene')
        .then(({ createDeviceScene }) => {
          if (cancelled) return
          dispose = createDeviceScene(canvas, {
            laptopScreens: projectsData.map((project) => project.image),
            phoneScreens: videoShowreel.map((video) => video.poster),
            tiles,
            reducedMotion,
            onReady: () => setStatus('ready'),
          })
        })
        .catch(() => { if (!cancelled) setStatus('failed') })
    }, { rootMargin: '700px' })
    observer.observe(host)

    return () => {
      cancelled = true
      observer.disconnect()
      dispose?.()
    }
  }, [reducedMotion])

  return (
    <div ref={hostRef} className="relative -mx-5 aspect-square sm:mx-0 sm:aspect-[1.1] lg:-ml-10 lg:-mr-14">
      <div aria-hidden="true" className="pointer-events-none absolute inset-[14%] rounded-full bg-[#1e6fff]/20 blur-[70px]" />
      {status === 'failed' ? (
        <img src="/images/about-stage.webp" alt="Laptop on a glowing blue stage" className="relative h-full w-full object-contain mix-blend-lighten" />
      ) : (
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="3D laptop showing my live projects, next to a phone playing my video reels"
          data-cursor-interactive
          className={`absolute inset-0 h-full w-full cursor-grab touch-pan-y transition-opacity duration-700 active:cursor-grabbing ${status === 'ready' ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </div>
  )
}
