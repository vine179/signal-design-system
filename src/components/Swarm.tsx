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
}

/**
 * The agent swarm: a deterministic square-dot field that reads as a live
 * distribution of routed runs. Drifts slowly, reacts to the pointer, and
 * renders a single static frame when motion is reduced.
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
    let visible = true
    let pointer: { x: number; y: number } | null = null

    const noiseA = makeNoise(9)
    const noiseB = makeNoise(31)

    const build = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.max(1, Math.round(width * dpr))
      canvas.height = Math.max(1, Math.round(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const rnd = mulberry32(12408224)
      const count = Math.round(clamp((width * height) / 150, 420, 1100))
      dots = Array.from({ length: count }, () => {
        const u = rnd() * 2 - 1
        const edge = 1 - Math.abs(u) * 0.62
        const inBand = rnd() < 0.52
        const y = inBand
          ? 0.9 + rnd() * 0.085
          : 0.96 - Math.pow(rnd(), 1.7) * 0.62 * edge
        return {
          x: 0.5 + u * 0.48 + (rnd() - 0.5) * 0.03,
          y: clamp(y + (rnd() - 0.5) * 0.018, 0.03, 0.995),
          s: 1.5 + Math.pow(rnd(), 1.55) * 6.1,
          a: 0.55 + rnd() * 0.45,
          ph: rnd() * 40,
          amp: 0.6 + rnd() * 1.7,
        }
      })
    }

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height)
      const t = time * 0.001

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i]
        const bx = d.x * width
        const by = d.y * height
        const dx = noiseA(t * 0.22 + d.ph) * d.amp
        const dy = noiseB(t * 0.19 + d.ph * 1.7) * d.amp * 0.7
        const wave = 0.5 + 0.5 * Math.sin(t * 0.95 + d.x * 7.5 + d.y * 4.2)

        let boost = 0
        if (pointer) {
          const px = bx + dx - pointer.x
          const py = by + dy - pointer.y
          const dist = Math.sqrt(px * px + py * py)
          boost = clamp(1 - dist / 85, 0, 1)
        }

        const size = d.s * (0.9 + wave * 0.22) + boost * 2.6
        const fadeTop = clamp((d.y - 0.38) / 0.36, 0.28, 1)
        ctx.globalAlpha = clamp(d.a * (0.62 + wave * 0.38) * fadeTop + boost * 0.4, 0, 1)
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
