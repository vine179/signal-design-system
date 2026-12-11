import type { CSSProperties } from 'react'
import { ArrowUpRight, Asterisk } from './Icons'
import { RadarMark } from './RadarMark'

export function FinalCTA() {
  return (
    <section id="pricing" className="row dark">
      <div className="rail" aria-hidden="true" />

      <div className="col">
        <div className="grid items-center gap-[clamp(30px,4vw,56px)] px-[clamp(12px,1.05vw,14px)] py-[clamp(48px,7vw,110px)] lg:grid-cols-[1fr_0.92fr]">
          <div className="reveal">
            <h2 className="display max-w-[5.7em] text-[clamp(2.4rem,5.1vw,4.7rem)] text-[#f6f3ed]">
              Ship agents that don&rsquo;t{' '}
              <span className="text-orange">break.</span>
            </h2>

            <p className="mt-[clamp(16px,1.9vw,24px)] max-w-[360px] text-[clamp(13.5px,1.05vw,16px)] leading-relaxed text-[#a8a29a]">
              Set up in under ten minutes. See every run from day one.
            </p>

            <div className="mt-[clamp(24px,3vw,38px)] flex flex-wrap items-center gap-x-5 gap-y-3">
              <a href="/pricing" className="btn btn-light group">
                <Asterisk
                  size={15}
                  className="text-orange transition-transform duration-500 group-hover:rotate-90"
                />
                Start free trial
              </a>
              <a
                href="mailto:hello@signal.dev"
                className="group inline-flex items-center gap-1.5 text-[clamp(12.5px,0.95vw,15px)] font-medium text-[#f1eee8] underline decoration-[#4a463f] underline-offset-[5px] transition-colors hover:text-orange hover:decoration-orange"
              >
                Talk to an engineer
                <ArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          <div className="reveal mx-auto w-full max-w-[470px]" style={{ '--d': '120ms' } as CSSProperties}>
            <RadarMark />
          </div>
        </div>
      </div>

      <div className="rail" aria-hidden="true" />
    </section>
  )
}
