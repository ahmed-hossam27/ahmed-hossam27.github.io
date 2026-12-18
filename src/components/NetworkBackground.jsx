import { useEffect, useRef } from 'react'

const COLORS = ['52,211,153', '34,211,238', '167,139,250']
const LINK = 165

const makeGlow = (color) => {
  const sprite = document.createElement('canvas')
  sprite.width = 64
  sprite.height = 64
  const sctx = sprite.getContext('2d')
  const g = sctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  g.addColorStop(0, `rgba(${color},0.85)`)
  g.addColorStop(0.3, `rgba(${color},0.4)`)
  g.addColorStop(1, `rgba(${color},0)`)
  sctx.fillStyle = g
  sctx.fillRect(0, 0, 64, 64)
  return sprite
}

const NetworkBackground = () => {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const host = canvas.parentElement
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    const mouse = { x: -999, y: -999, on: false }
    const glow = Object.fromEntries(COLORS.map((color) => [color, makeGlow(color)]))
    let W = 0
    let H = 0
    let nodes = []
    let pulses = []
    let raf = 0
    let visible = true
    let lastFrame = 0

    const resize = () => {
      const r = host.getBoundingClientRect()
      W = r.width
      H = r.height
      canvas.width = W * dpr
      canvas.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const density = W < 640 ? 18000 : 10500
      nodes = Array.from({ length: Math.round((W * H) / density) }, (_, i) => {
        const z = 0.4 + Math.random() * 0.9
        return {
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.25 * z,
          vy: (Math.random() - 0.5) * 0.25 * z,
          z,
          c: COLORS[i % 3],
        }
      })
    }

    const draw = () => {
      ctx.clearRect(0, 0, W, H)

      for (const p of nodes) {
        if (!reduce) {
          p.x += p.vx
          p.y += p.vy
          if (mouse.on) {
            const dx = mouse.x - p.x
            const dy = mouse.y - p.y
            const d = Math.hypot(dx, dy)
            if (d < 220 && d > 1) {
              p.x += (dx / d) * 0.35 * p.z
              p.y += (dy / d) * 0.35 * p.z
            }
          }
          if (p.x < 0 || p.x > W) p.vx *= -1
          if (p.y < 0 || p.y > H) p.vy *= -1
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < LINK) {
            ctx.strokeStyle = `rgba(${a.c},${(0.55 * (1 - d / LINK) * Math.min(a.z, b.z)).toFixed(3)})`
            ctx.lineWidth = 0.9
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
            if (!reduce && Math.random() < 0.0006 && pulses.length < 14) {
              pulses.push({ a, b, t: 0 })
            }
          }
        }

        if (mouse.on) {
          const d = Math.hypot(a.x - mouse.x, a.y - mouse.y)
          if (d < 200) {
            ctx.strokeStyle = `rgba(52,211,153,${(0.7 * (1 - d / 200)).toFixed(3)})`
            ctx.lineWidth = 1.1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(mouse.x, mouse.y)
            ctx.stroke()
          }
        }
      }

      for (const p of nodes) {
        const r = 5 + p.z * 6
        ctx.globalAlpha = 0.55 + p.z * 0.25
        ctx.drawImage(glow[p.c], p.x - r, p.y - r, r * 2, r * 2)
        ctx.globalAlpha = 1
        ctx.fillStyle = `rgba(${p.c},${0.7 + p.z * 0.3})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, 1.2 + p.z * 1.4, 0, 7)
        ctx.fill()
      }

      pulses = pulses.filter((p) => {
        p.t += 0.02
        if (p.t >= 1) return false
        const px = p.a.x + (p.b.x - p.a.x) * p.t
        const py = p.a.y + (p.b.y - p.a.y) * p.t
        ctx.drawImage(glow['52,211,153'], px - 9, py - 9, 18, 18)
        ctx.fillStyle = '#fff'
        ctx.beginPath()
        ctx.arc(px, py, 2.2, 0, 7)
        ctx.fill()
        return true
      })

      if (mouse.on) {
        const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 140)
        g.addColorStop(0, 'rgba(52,211,153,.18)')
        g.addColorStop(1, 'rgba(52,211,153,0)')
        ctx.fillStyle = g
        ctx.fillRect(mouse.x - 140, mouse.y - 140, 280, 280)
      }
    }

    const loop = (time) => {
      if (visible && !document.hidden && time - lastFrame > 40) {
        lastFrame = time
        draw()
      }
      raf = requestAnimationFrame(loop)
    }

    const move = (e) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
      mouse.on = true
    }

    const leave = () => {
      mouse.on = false
      mouse.x = mouse.y = -999
    }

    let idleId = 0
    let useIdle = false

    const start = () => {
      host.addEventListener('pointermove', move)
      host.addEventListener('pointerleave', leave)
      raf = requestAnimationFrame(loop)
    }

    const schedule = () => {
      if ('requestIdleCallback' in window) {
        useIdle = true
        idleId = window.requestIdleCallback(start, { timeout: 1500 })
      } else {
        idleId = setTimeout(start, 400)
      }
    }

    resize()
    window.addEventListener('resize', resize)
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting
    })
    io.observe(host)

    if (reduce) {
      draw()
    } else {
      draw()
      if (document.readyState === 'complete') schedule()
      else window.addEventListener('load', schedule, { once: true })
    }

    return () => {
      cancelAnimationFrame(raf)
      if (idleId) {
        if (useIdle) window.cancelIdleCallback(idleId)
        else clearTimeout(idleId)
      }
      io.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('load', schedule)
      host.removeEventListener('pointermove', move)
      host.removeEventListener('pointerleave', leave)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />
}

export default NetworkBackground
