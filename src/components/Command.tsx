import type { CSSProperties, ReactNode } from 'react'
import { ArrowUpRight } from './Icons'

const kw = 'text-[#e8642a]'
const str = 'text-[#c8b184]'
const fn = 'text-[#efece6]'
const prop = 'text-[#a9a39a]'
const punct = 'text-[#8a847c]'
const num = 'text-[#d99c63]'

const lines: ReactNode[] = [
  <>
    <span className={kw}>import</span> <span className={punct}>{'{'}</span>{' '}
    <span className={fn}>agent</span>
    <span className={punct}>, </span>
    <span className={fn}>tool</span>
    <span className={punct}>, </span>
    <span className={fn}>route</span>
    <span className={punct}>, </span>
    <span className={fn}>budget</span> <span className={punct}>{'}'}</span>{' '}
    <span className={kw}>from</span> <span className={str}>'@signal/sdk'</span>
  </>,
  <>
    <span className={kw}>export default</span> <span className={fn}>agent</span>
    <span className={punct}>({'{'}</span>
  </>,
  <>
    {'  '}
    <span className={prop}>name</span>
    <span className={punct}>: </span>
    <span className={str}>'support-triage'</span>
    <span className={punct}>,</span>
  </>,
  <>
    {'  '}
    <span className={prop}>model</span>
    <span className={punct}>: </span>
    <span className={fn}>route</span>
    <span className={punct}>({'{ '}</span>
    <span className={prop}>primary</span>
    <span className={punct}>: </span>
    <span className={str}>'large'</span>
    <span className={punct}>, </span>
    <span className={prop}>fallback</span>
    <span className={punct}>: </span>
    <span className={str}>'small'</span> <span className={punct}>{' }),'}</span>
  </>,
  <>
    {'  '}
    <span className={prop}>tools</span>
    <span className={punct}>: [</span>
    <span className={fn}>tool</span>
    <span className={punct}>.</span>
    <span className={fn}>zendesk</span>
    <span className={punct}>(), </span>
    <span className={fn}>tool</span>
    <span className={punct}>.</span>
    <span className={fn}>postgres</span>
    <span className={punct}>(</span>
    <span className={str}>'tickets'</span>
    <span className={punct}>)],</span>
  </>,
  <>
    {'  '}
    <span className={prop}>budget</span>
    <span className={punct}>: </span>
    <span className={fn}>budget</span>
    <span className={punct}>.</span>
    <span className={fn}>perRun</span>
    <span className={punct}>({'{ '}</span>
    <span className={prop}>usd</span>
    <span className={punct}>: </span>
    <span className={num}>0.02</span> <span className={punct}>{' }),'}</span>
  </>,
  <>
    <span className={punct}>{'})'}</span>
  </>,
]

export function Command() {
  return (
    <section id="sdk" className="row dark">
      <div className="rail" aria-hidden="true" />

      <div className="col">
        <div className="grid items-center gap-[clamp(30px,4vw,58px)] px-[clamp(12px,1.05vw,14px)] py-[clamp(46px,6.4vw,92px)] lg:grid-cols-[0.86fr_1.14fr]">
          <div className="reveal">
            <h2 className="display text-[clamp(2rem,3.6vw,3.4rem)] text-[#f6f3ed]">
              Ship an agent <br />
              in one <br />
              command.
            </h2>

            <p className="copy copy-dark mt-[clamp(14px,1.6vw,20px)] max-w-[340px]">
              Define agents in TypeScript, set a budget, then deploy. Signal
              handles versions, isolation and scale.
            </p>

            <a
              href="/docs"
              className="group mt-[clamp(20px,2.4vw,30px)] inline-flex items-center gap-1.5 text-[clamp(12.5px,0.95vw,15px)] font-medium text-[#f1eee8] underline decoration-[#4a463f] underline-offset-[5px] transition-colors hover:text-orange hover:decoration-orange"
            >
              Read the SDK docs
              <ArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <div className="reveal min-w-0" style={{ '--d': '120ms' } as CSSProperties}>
            <div className="border border-[#2b2b29] bg-[#0f0f0e]">
              <div className="flex items-center justify-between border-b border-[#2b2b29] px-4 py-3">
                <span className="micro flex items-center gap-2 text-[#cfcac2] tracking-[0.04em]" style={{ textTransform: 'none' }}>
                  <span className="size-[5px] rounded-full bg-orange" />
                  agent.ts
                </span>
                <span className="micro text-[#8f8a82]">TypeScript</span>
              </div>

              <div className="overflow-x-auto px-4 py-[clamp(14px,1.6vw,20px)]">
                <pre className="font-mono text-[clamp(10.5px,0.86vw,12.5px)] leading-[1.95]">
                  {lines.map((line, i) => (
                    <div key={i} className="flex gap-4 whitespace-pre">
                      <span className="w-3 shrink-0 text-right text-[#b5754f]">
                        {i + 1}
                      </span>
                      <span className="text-[#e6e1d9]">{line}</span>
                    </div>
                  ))}
                </pre>
              </div>

              <div className="flex items-center gap-2 border-t border-[#2b2b29] px-4 py-3">
                <span className="size-[5px] rounded-full bg-orange live-dot" />
                <span className="micro text-[#8f8a82]">
                  Deployed{' '}
                  <span className="text-[#d6d0c7] tracking-[0.04em]" style={{ textTransform: 'none' }}>support-triage@v12</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="rail" aria-hidden="true" />
    </section>
  )
}
