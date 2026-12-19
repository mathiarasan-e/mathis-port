import { useEffect, useRef } from 'react'

/** Soft blue spotlight that follows the cursor. Disabled on touch devices. */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return

    let frame = 0
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const el = ref.current
        if (!el) return
        el.style.setProperty('--x', `${event.clientX}px`)
        el.style.setProperty('--y', `${event.clientY}px`)
        el.style.opacity = '1'
      })
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-0 transition-opacity duration-700"
      style={{
        background:
          'radial-gradient(520px circle at var(--x, 50%) var(--y, 50%), rgba(37, 99, 235, 0.10), transparent 65%)',
      }}
    />
  )
}
