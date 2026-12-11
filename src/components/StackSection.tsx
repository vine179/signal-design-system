import type { CSSProperties } from 'react'
import { useState } from 'react'
import { ArrowUpRight } from './Icons'
import { StackScene } from './StackScene'
import { STACK_LAYERS } from '../lib/stack'
import { useInView } from '../lib/hooks'

const N = STACK_LAYERS.length

const corners = [
  'top-3 left-3 border-t border-l',
  'top-3 right-3 border-t border-r',
  'bottom-3 left-3 border-b border-l',
  'bottom-3 right-3 border-b border-r',
]

export function StackSection() {
  const [active, setActive] = useState(N - 1)
  const [ref, seen] = useInView<HTMLDivElement>(0.22)

  const rows = STACK_LAYERS.map((layer, i) => ({ layer, i })).reverse()

  return (
    <section id="stack" className="row border-t border-rule">
      <div className="rail" aria-hidden="true" />

      <div className="col">
        <div className="grid lg:grid-cols-[1.06fr_1fr]">
          <div
            ref={ref}
            className="stack-dotgrid relative flex items-center justify-center overflow-hidden border-b border-rule px-[clamp(12px,1.4vw,20px)] py-[clamp(18px,2.4vw,34px)] lg:border-r lg:border-b-0"
          >
            <div
              className="stack-dotgrid pointer-events-none absolute inset-0 z-0"
              aria-hidden="true"
            />

            {corners.map((c) => (
              <span
                key={c}
                className={`absolute z-20 size-2 border-[#cfc9be] ${c}`}
                aria-hidden="true"
              />
            ))}

            <span className="micro pointer-events-none absolute top-4 left-5 z-20 text-ink-soft">
              Stack / 05 layers
            </span>
            <span className="micro pointer-events-none absolute top-4 right-5 z-20 text-ink-soft">
              Signal runtime 2.4
            </span>
            <span className="micro pointer-events-none absolute bottom-4 left-5 z-20 text-ink-soft">
              01 plane / zero glue
            </span>
            <span className="micro pointer-events-none absolute right-5 bottom-4 z-20 hidden text-ink-soft sm:block">
              Scale 1:1
            </span>

            <div className="relative z-10 w-full max-w-[560px]">
              <StackScene active={active} seen={seen} />
            </div>
          </div>

          <div className="reveal flex flex-col justify-center px-[clamp(16px,2.2vw,34px)] py-[clamp(40px,5vw,72px)]">
            <span className="inline-flex items-center gap-2">
              <span className="size-[4px] bg-orange" aria-hidden="true" />
              <span className="micro text-ink-soft">The runtime</span>
            </span>

            <h2 className="display mt-[clamp(14px,1.6vw,20px)] max-w-[9.6em] text-[clamp(2rem,3.55vw,3.35rem)] text-ink">
              Every layer. <br />
              One plane.
            </h2>

            <p className="copy mt-[clamp(14px,1.6vw,20px)] max-w-[370px]">
              Signal replaces the glue between your agent and everything it
              touches &mdash; one runtime, one policy boundary, one trace.
            </p>

            <div
              role="group"
              aria-label="Runtime layers"
              className="-mx-2 mt-[clamp(24px,3vw,36px)] border-b border-rule"
            >
              {rows.map(({ layer, i }) => {
                const isActive = active === i

                return (
                  <button
                    key={layer.id}
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-pressed={isActive}
                    className={`group grid w-full grid-cols-[26px_minmax(0,1fr)_14px] items-start gap-x-3 border-t border-rule px-2 py-[clamp(10px,1.05vw,14px)] text-left transition-colors duration-300 ${
                      isActive ? 'bg-[#efe9df]' : 'hover:bg-[#f1ece3]'
                    }`}
                  >
                    <span
                      className={`micro pt-[3px] transition-colors ${
                        isActive ? 'text-orange' : 'text-ink-mute'
                      }`}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>

                    <span className="min-w-0">
                      <span className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                        <span
                          className={`text-[clamp(13.5px,1.08vw,16px)] font-medium tracking-[-0.015em] transition-colors ${
                            isActive ? 'text-ink' : 'text-ink group-hover:text-orange'
                          }`}
                        >
                          {layer.name}
                        </span>
                        <span
                          className={`micro ${
                            isActive ? 'text-ink-soft' : 'text-ink-mute'
                          }`}
                        >
                          {layer.tag}
                        </span>
                      </span>
                      <span
                        className={`mt-1 block text-[clamp(11.5px,0.86vw,13px)] leading-snug transition-colors ${
                          isActive ? 'text-ink-soft' : 'text-ink-mute'
                        }`}
                      >
                        {layer.desc}
                      </span>
                    </span>

                    <ArrowUpRight
                      size={12}
                      className={`mt-1 text-orange transition-opacity duration-300 ${
                        isActive
                          ? 'opacity-100'
                          : 'opacity-0 group-hover:opacity-60 group-focus-visible:opacity-60'
                      }`}
                    />
                  </button>
                )
              })}
            </div>

            <div className="mt-[clamp(16px,2vw,24px)] flex flex-wrap items-center justify-between gap-3">
              <a
                href="/docs"
                className="group inline-flex items-center gap-1.5 text-[clamp(12.5px,0.95vw,15px)] font-medium text-ink underline decoration-[#c8c1b5] underline-offset-[5px] transition-colors hover:text-orange hover:decoration-orange"
              >
                See it in code
                <ArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <span
                className="micro text-ink-mute"
                style={{ '--d': '120ms' } as CSSProperties}
              >
                40 ms cold start
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="rail" aria-hidden="true" />
    </section>
  )
}
