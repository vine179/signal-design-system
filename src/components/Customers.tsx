import { useLayoutEffect, useRef, useState } from 'react'
import type { TransitionEvent } from 'react'
import { ArrowUpRight } from './Icons'
import { useReducedMotion } from '../lib/hooks'

type Testimonial = {
  company: string
  quote: string
  name: string
  role: string
  initials: string
  tone: string
}

const testimonials: Testimonial[] = [
  {
    company: 'Parcel/AI',
    quote:
      'Self-hosting in our VPC took an afternoon. Security signed off because every action lands in the audit log.',
    name: 'Lena Hoffmann',
    role: 'Platform Lead',
    initials: 'LH',
    tone: 'bg-[#e9e2d4] text-[#4a433a]',
  },
  {
    company: 'Relaylane',
    quote:
      'Signal gave us one place to see every agent run. Our token bill dropped by a third in the first month.',
    name: 'Maya Okafor',
    role: 'CTO',
    initials: 'MO',
    tone: 'bg-[#e5dfd3] text-[#4a433a]',
  },
  {
    company: 'Loomstack',
    quote:
      'We replaced forty cron jobs with one control plane. On-call went from nightly pages to a quiet week.',
    name: 'Daniel Kim',
    role: 'Staff Engineer',
    initials: 'DK',
    tone: 'bg-[#eae4d8] text-[#4a433a]',
  },
  {
    company: 'Arclight',
    quote:
      'Every run has a trace we can hand to compliance. That alone turned a six-week review into one meeting.',
    name: 'Priya Raman',
    role: 'Head of AI',
    initials: 'PR',
    tone: 'bg-[#e7e3d9] text-[#4a433a]',
  },
  {
    company: 'Fieldnote',
    quote:
      'Budget guardrails caught a runaway loop on day one. The agent kept working and we kept the invoice.',
    name: 'Tomas Berg',
    role: 'VP Engineering',
    initials: 'TB',
    tone: 'bg-[#ece6da] text-[#4a433a]',
  },
]

const COUNT = testimonials.length
const START = COUNT
const COPIES = 3

const loop = Array.from({ length: COPIES }, (_, copy) =>
  testimonials.map((item) => ({ ...item, key: `${copy}-${item.company}`, copy })),
).flat()

const wrap = (index: number) => {
  if (index >= START + COUNT) return index - COUNT
  if (index < START) return index + COUNT
  return index
}

export function Customers() {
  const viewport = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const busy = useRef(false)
  const [index, setIndex] = useState(START)
  const [instant, setInstant] = useState(false)
  const [size, setSize] = useState({ width: 1440, card: 352, gap: 16 })
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    const vp = viewport.current
    const tr = track.current
    if (!vp || !tr) return

    const measure = () => {
      const first = tr.firstElementChild as HTMLElement | null
      if (!first) return
      const gap = parseFloat(getComputedStyle(tr).columnGap) || 16
      const next = {
        width: vp.clientWidth,
        card: first.getBoundingClientRect().width,
        gap,
      }
      setSize((prev) =>
        prev.width === next.width &&
        Math.abs(prev.card - next.card) < 0.5 &&
        prev.gap === next.gap
          ? prev
          : next,
      )
    }

    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(vp)
    ro.observe(tr.firstElementChild as Element)
    return () => ro.disconnect()
  }, [])

  useLayoutEffect(() => {
    if (!instant) return
    let second = 0
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => setInstant(false))
    })
    return () => {
      cancelAnimationFrame(first)
      cancelAnimationFrame(second)
    }
  }, [instant])

  const pitch = size.card + size.gap
  const offset = size.width / 2 - size.card / 2 - index * pitch
  const current = testimonials[((index % COUNT) + COUNT) % COUNT]

  const move = (dir: number) => {
    if (reduced) {
      setIndex((i) => wrap(i + dir))
      return
    }
    if (busy.current) return
    busy.current = true
    setIndex((i) => i + dir)
  }

  const handleTransitionEnd = (event: TransitionEvent<HTMLDivElement>) => {
    if (event.target !== track.current || event.propertyName !== 'transform') return
    if (!busy.current) return

    const next = wrap(index)
    if (next !== index) {
      busy.current = false
      setInstant(true)
      setIndex(next)
      return
    }
    busy.current = false
  }

  return (
    <section id="customers" className="row border-t border-rule">
      <div className="rail" aria-hidden="true" />

      <div className="col">
        <div className="px-[clamp(12px,1.05vw,14px)] py-[clamp(40px,5.2vw,76px)]">
          <div className="flex items-end justify-between gap-6">
            <div className="reveal">
              <span className="inline-flex items-center gap-2">
                <span className="size-[4px] bg-orange" aria-hidden="true" />
                <span className="micro text-ink-soft">Customers</span>
              </span>

              <h2 className="display mt-[clamp(14px,1.6vw,20px)] max-w-[15em] text-[clamp(2rem,3.55vw,3.35rem)] text-ink">
                Teams ship agents with Signal.
              </h2>
            </div>

            <div className="flex shrink-0 items-center gap-2 pb-1">
              <button
                type="button"
                onClick={() => move(-1)}
                aria-label="Previous testimonials"
                className="flex size-10 items-center justify-center border border-rule bg-paper text-ink transition-colors hover:border-ink"
              >
                <ArrowUpRight size={15} className="-rotate-[135deg]" />
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                aria-label="Next testimonials"
                className="flex size-10 items-center justify-center border border-ink bg-ink text-paper transition-colors hover:border-orange hover:bg-orange"
              >
                <ArrowUpRight size={15} className="rotate-45" />
              </button>
            </div>
          </div>

          <p className="sr-only" aria-live="polite">
            Showing {current.company}, testimonial {(((index % COUNT) + COUNT) % COUNT) + 1} of{' '}
            {COUNT}.
          </p>

          <div
            ref={viewport}
            className="reveal bleed-x relative mt-[clamp(24px,3.2vw,42px)] overflow-hidden"
            role="region"
            aria-roledescription="carousel"
            aria-label="Customer testimonials"
          >
            <div
              ref={track}
              onTransitionEnd={handleTransitionEnd}
              className="flex w-max gap-4 will-change-transform"
              style={{
                transform: `translate3d(${offset}px, 0, 0)`,
                transition:
                  instant || reduced
                    ? 'none'
                    : 'transform 650ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              {loop.map((item) => (
                <article
                  key={item.key}
                  aria-hidden={item.copy === 1 ? undefined : true}
                  className="flex w-[min(84vw,352px)] shrink-0 flex-col border border-rule bg-[#fbfaf7] p-[clamp(16px,1.8vw,24px)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className="inline-block -translate-y-1 font-serif text-[44px] leading-[0.7] text-orange"
                      aria-hidden="true"
                    >
                      &ldquo;
                    </span>
                    <span className="micro pt-1 text-ink-soft">{item.company}</span>
                  </div>

                  <p className="mt-[clamp(18px,2.4vw,30px)] text-[clamp(14.5px,1.15vw,17px)] leading-[1.5] tracking-[-0.01em] text-ink">
                    {item.quote}
                  </p>

                  <div className="mt-auto pt-[clamp(24px,3.4vw,42px)]">
                    <div className="flex items-center gap-3 border-t border-rule pt-4">
                      <span
                        className={`flex size-9 shrink-0 items-center justify-center text-[11px] font-medium tracking-[0.06em] ${item.tone}`}
                      >
                        {item.initials}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-[13.5px] font-medium tracking-[-0.01em] text-ink">
                          {item.name}
                        </div>
                        <div className="micro mt-0.5 text-ink-soft">{item.role}</div>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="rail" aria-hidden="true" />
    </section>
  )
}
