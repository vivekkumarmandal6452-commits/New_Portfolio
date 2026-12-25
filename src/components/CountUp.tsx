import { animate, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef } from 'react'

/** Counts up to values such as "70+" once they come into view. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const element = ref.current
    const match = value.match(/^(\d+)(.*)$/)
    if (!element || !match || !inView || reducedMotion) return
    const controls = animate(0, Number(match[1]), {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => { element.textContent = `${Math.round(latest)}${match[2]}` },
    })
    return () => { controls.stop(); element.textContent = value }
  }, [inView, reducedMotion, value])

  return <span ref={ref} className="tabular-nums">{value}</span>
}
