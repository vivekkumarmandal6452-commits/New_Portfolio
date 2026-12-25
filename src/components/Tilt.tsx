import type { PointerEvent, ReactNode } from 'react'

/** Leans its content towards the mouse in 3D. Children can sit at different depths with .tilt-layer. */
export function Tilt({ children, max = 7, className = '' }: { children: ReactNode; max?: number; className?: string }) {
  const move = (event: PointerEvent<HTMLSpanElement>) => {
    if (event.pointerType !== 'mouse') return
    const element = event.currentTarget
    const rect = element.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height
    element.style.setProperty('--tilt-x', `${(0.5 - y) * 2 * max}deg`)
    element.style.setProperty('--tilt-y', `${(x - 0.5) * 2 * max}deg`)
    element.style.setProperty('--glare-x', `${x * 100}%`)
    element.style.setProperty('--glare-y', `${y * 100}%`)
  }
  const reset = (event: PointerEvent<HTMLSpanElement>) => {
    event.currentTarget.style.setProperty('--tilt-x', '0deg')
    event.currentTarget.style.setProperty('--tilt-y', '0deg')
  }

  // The outer span keeps a still hit area, so the card does not jitter at its edges.
  return (
    <span onPointerMove={move} onPointerLeave={reset} className={`tilt ${className}`}>
      <span className="tilt-body">{children}</span>
    </span>
  )
}
