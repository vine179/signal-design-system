import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../lib/hooks'
import { clamp, makeNoise, mulberry32 } from '../lib/rng'

type Dot = {
  x: number
  y: number
  s: number
  a: number
  ph: number
  amp: number
  vy: number
}

/**
 * The agent swarm: a deterministic field of square particles emitted along the
 * top edge that fall, sway and fade through the band. Renders a single static
 * frame when motion is reduced.
 */
export function Swarm({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let dots: Dot[] = []
    let width = 0
    let height = 0
    let frame = 0
    let last = 0
    let visible = true
    let pointer: { x: number; y: number } | null = null
    let rnd = mulberry32(12408224)

    const noiseA = makeNoise(9)
    const noiseB = makeNoise(31)

    /** A fresh particle entering from the top of the band. */
    const emit = (seeded = false): Dot => {
      const u = rnd() * 2 - 1
      return {
        x: 0.5 + u * 0.47 + (rnd() - 0.5) * 0.03,
        y: seeded ? rnd() * 1.08 - 0.04 : -0.03 - rnd() * 0.04,
        s: 1.5 + Math.pow(rnd(), 1.55) * 6.1,
        a: 0.5 + rnd() * 0.5,
        ph: rnd() * 40,
        amp: 0.7 + rnd() * 2.1,
        vy: 10 + Math.pow(rnd(), 1.4) * 26,
      }
    }

    const build = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.max(1, Math.round(width * dpr))
      canvas.height = Math.max(1, Math.round(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      rnd = mulberry32(12408224)
      const count = Math.round(clamp((width * height) / 150, 420, 1100))
      // Seed the whole band so the first frame is already populated.
      dots = Array.from({ length: count }, () => emit(true))
    }

    const draw = (time: number) => {
      const dt = last ? Math.min((time - last) / 1000, 0.05) : 0
      last = time
      const t = time * 0.001

      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i]

        // Depth-dependent speed: slower near the floor, so the field settles
        // into a soft band while still flowing through.
        d.y += ((d.vy * (1.15 - 0.55 * d.y)) / height) * dt
        if (d.y > 1.05) {
          Object.assign(d, emit())
        }

        const bx = d.x * width
        const by = d.y * height
        const dx = noiseA(t * 0.22 + d.ph) * d.amp
        const dy = noiseB(t * 0.19 + d.ph * 1.7) * d.amp * 0.35
        const wave = 0.5 + 0.5 * Math.sin(t * 0.95 + d.x * 7.5 + d.y * 4.2)

        let boost = 0
        if (pointer) {
          const px = bx + dx - pointer.x
          const py = by + dy - pointer.y
          const dist = Math.sqrt(px * px + py * py)
          boost = clamp(1 - dist / 85, 0, 1)
        }

        // Soft emission and exit so wrapping never shows a hard edge.
        const fadeIn = clamp((d.y + 0.04) / 0.09, 0, 1)
        const fadeOut = clamp((1.03 - d.y) / 0.14, 0, 1)
        const edge = Math.min(fadeIn, fadeOut)

        const size = d.s * (0.9 + wave * 0.22) + boost * 2.6
        ctx.globalAlpha = clamp(
          d.a * (0.6 + wave * 0.4) * edge + boost * 0.4,
          0,
          1,
        )
        ctx.fillStyle = boost > 0.25 ? '#ff6a26' : '#ff4d00'
        ctx.fillRect(bx + dx, by + dy, size, size)
      }
      ctx.globalAlpha = 1

      if (!reduced && visible) frame = requestAnimationFrame(draw)
    }

    build()
    if (reduced) {
      draw(0)
    } else {
      frame = requestAnimationFrame(draw)
    }

    const ro = new ResizeObserver(() => {
      build()
      if (reduced) draw(0)
    })
    ro.observe(canvas)

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible && !reduced) {
          last = 0
          cancelAnimationFrame(frame)
          frame = requestAnimationFrame(draw)
        }
      },
      { threshold: 0 },
    )
    io.observe(canvas)

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top }
    }
    const onLeave = () => {
      pointer = null
    }
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerleave', onLeave)

    return () => {
      cancelAnimationFrame(frame)
      ro.disconnect()
      io.disconnect()
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerleave', onLeave)
    }
  }, [reduced])

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-auto block size-full ${className}`}
      aria-hidden="true"
    />
  )
}
