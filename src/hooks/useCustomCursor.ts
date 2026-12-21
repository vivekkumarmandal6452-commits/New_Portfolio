import { useEffect, useRef, useState } from 'react'

export function useCustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)
  const position = useRef({ x: -100, y: -100 })
  const rendered = useRef({ x: -100, y: -100 })
  const frame = useRef<number | null>(null)
  const hasPointer = useRef(false)

  useEffect(() => {
    const query = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setEnabled(query.matches && !reducedMotion.matches)
    update()
    query.addEventListener('change', update)
    reducedMotion.addEventListener('change', update)

    return () => {
      query.removeEventListener('change', update)
      reducedMotion.removeEventListener('change', update)
    }
  }, [])

  useEffect(() => {
    if (!enabled) return
    const cursor = document.documentElement

    const paint = () => {
      const deltaX = position.current.x - rendered.current.x
      const deltaY = position.current.y - rendered.current.y

      // A high follow factor keeps the cursor responsive while preserving a small premium trail.
      if (Math.abs(deltaX) < 0.15 && Math.abs(deltaY) < 0.15) {
        rendered.current = { ...position.current }
        frame.current = null
      } else {
        rendered.current.x += deltaX * 0.56
        rendered.current.y += deltaY * 0.56
        frame.current = requestAnimationFrame(paint)
      }

      cursor.style.setProperty('--cursor-x', `${rendered.current.x}px`)
      cursor.style.setProperty('--cursor-y', `${rendered.current.y}px`)
    }

    const requestPaint = () => {
      if (frame.current === null) frame.current = requestAnimationFrame(paint)
    }

    const move = (event: PointerEvent) => {
      position.current = { x: event.clientX, y: event.clientY }
      if (!hasPointer.current) {
        rendered.current = { ...position.current }
        hasPointer.current = true
      }
      requestPaint()
    }
    const checkTarget = (event: PointerEvent) => {
      setHovering(Boolean((event.target as Element | null)?.closest('a, button, [data-cursor-interactive]')))
    }

    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerover', checkTarget, { passive: true })
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', checkTarget)
      if (frame.current !== null) cancelAnimationFrame(frame.current)
      frame.current = null
      hasPointer.current = false
      cursor.style.removeProperty('--cursor-x')
      cursor.style.removeProperty('--cursor-y')
    }
  }, [enabled])
  return { enabled, hovering }
}
