import { useCustomCursor } from '../hooks/useCustomCursor'

export function CustomCursor() {
  const { enabled, hovering } = useCustomCursor()
  if (!enabled) return null
  return (
    <div className={`custom-cursor ${hovering ? 'is-hovering' : ''}`} aria-hidden="true">
      <span />
    </div>
  )
}
