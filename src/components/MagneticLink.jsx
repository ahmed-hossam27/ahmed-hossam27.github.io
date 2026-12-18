import { useRef } from 'react'

const MAX_PULL = 6

const MagneticLink = ({ className = '', children, ...props }) => {
  const ref = useRef(null)

  const handleMove = (event) => {
    const node = ref.current
    if (!node || event.pointerType !== 'mouse') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    const rect = node.getBoundingClientRect()
    const dx = event.clientX - (rect.left + rect.width / 2)
    const dy = event.clientY - (rect.top + rect.height / 2)
    const length = Math.hypot(dx, dy) || 1
    const pull = Math.min(MAX_PULL, (length / Math.max(rect.width, rect.height)) * 10)
    node.style.setProperty('--mag-x', `${((dx / length) * pull).toFixed(2)}px`)
    node.style.setProperty('--mag-y', `${((dy / length) * pull).toFixed(2)}px`)
  }

  const handleLeave = () => {
    const node = ref.current
    if (!node) return
    node.style.setProperty('--mag-x', '0px')
    node.style.setProperty('--mag-y', '0px')
  }

  return (
    <a
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onPointerCancel={handleLeave}
      className={`magnetic ${className}`.trim()}
      {...props}
    >
      {children}
    </a>
  )
}

export default MagneticLink
