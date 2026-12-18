import { useEffect, useRef } from 'react'

const MAX_PULL = 6

const MagneticLink = ({ className = '', children, ...props }) => {
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    let raf = 0
    let lastX = 0
    let lastY = 0

    const apply = () => {
      raf = 0
      const rect = node.getBoundingClientRect()
      const dx = lastX - (rect.left + rect.width / 2)
      const dy = lastY - (rect.top + rect.height / 2)
      const length = Math.hypot(dx, dy) || 1
      const pull = Math.min(MAX_PULL, (length / Math.max(rect.width, rect.height)) * 10)
      node.style.setProperty('--mag-x', `${((dx / length) * pull).toFixed(2)}px`)
      node.style.setProperty('--mag-y', `${((dy / length) * pull).toFixed(2)}px`)
    }

    const handleMove = (event) => {
      if (event.pointerType && event.pointerType !== 'mouse') return
      lastX = event.clientX
      lastY = event.clientY
      if (!raf) raf = requestAnimationFrame(apply)
    }

    const handleLeave = () => {
      if (raf) {
        cancelAnimationFrame(raf)
        raf = 0
      }
      node.style.setProperty('--mag-x', '0px')
      node.style.setProperty('--mag-y', '0px')
    }

    node.addEventListener('pointermove', handleMove, { passive: true })
    node.addEventListener('pointerleave', handleLeave)
    node.addEventListener('pointercancel', handleLeave)

    return () => {
      if (raf) cancelAnimationFrame(raf)
      node.removeEventListener('pointermove', handleMove)
      node.removeEventListener('pointerleave', handleLeave)
      node.removeEventListener('pointercancel', handleLeave)
    }
  }, [])

  return (
    <a ref={ref} className={`magnetic ${className}`.trim()} {...props}>
      {children}
    </a>
  )
}

export default MagneticLink
