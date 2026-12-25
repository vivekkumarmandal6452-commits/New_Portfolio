const OPEN_REEL = 'portfolio:open-reel'

/** Opens the reel player on a given video from anywhere on the page. */
export function openReel(index: number) {
  window.dispatchEvent(new CustomEvent<number>(OPEN_REEL, { detail: index }))
}

export function onOpenReel(handler: (index: number) => void) {
  const listener = (event: Event) => handler((event as CustomEvent<number>).detail)
  window.addEventListener(OPEN_REEL, listener)
  return () => window.removeEventListener(OPEN_REEL, listener)
}
