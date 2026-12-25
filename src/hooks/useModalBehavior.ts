import { useEffect, useRef } from 'react'

/** Escape closes the dialog, the page behind it stops scrolling, and focus returns to the opener. */
export function useModalBehavior(open: boolean, onClose: () => void) {
  const closeRef = useRef(onClose)

  useEffect(() => {
    closeRef.current = onClose
  })

  useEffect(() => {
    if (!open) return
    const opener = document.activeElement as HTMLElement | null
    const root = document.documentElement
    const previousOverflow = root.style.overflow
    root.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeRef.current()
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      root.style.overflow = previousOverflow
      opener?.focus({ preventScroll: true })
    }
  }, [open])
}
