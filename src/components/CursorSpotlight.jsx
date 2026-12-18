import { useEffect, useRef } from 'react'

const CursorSpotlight = () => {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return undefined

    let raf = 0
    let x = 0
    let y = 0

    const apply = () => {
      raf = 0
      el.style.setProperty('--x', `${x}px`)
      el.style.setProperty('--y', `${y}px`)
    }

    const move = (event) => {
      if (event.pointerType && event.pointerType !== 'mouse') return
      x = event.clientX
      y = event.clientY
      if (!raf) raf = requestAnimationFrame(apply)
    }

    window.addEventListener('pointermove', move, { passive: true })

    return () => {
      window.removeEventListener('pointermove', move)
      cancelAnimationFrame(raf)
    }
  }, [])

  return <div id="spot" ref={ref} aria-hidden="true" />
}

export default CursorSpotlight
