import type { CSSProperties } from 'react'
import { ArrowUpRight, CheckIcon } from '../components/Icons'
import { FlowDiagram } from '../components/Diagrams'
import {
  FigureFrame,
  PageCta,
  PageHero,
  PageSection,
  SectionIntro,
} from '../components/Page'

const steps = [
  {
    n: '01',
    title: 'Define',
    copy: 'Describe the agent in TypeScript. Prompt, tools, model route and a per-run budget sit in one file.',
    tag: 'agent.ts',
  },
  {
    n: '02',
    title: 'Deploy',
    copy: 'One command ships a version. Every version is isolated, addressable and instantly rollback-able.',
    tag: 'signal deploy',
  },
  {
    n: '03',
    title: 'Route',
    copy: 'Signal picks the best eligible model for each run, then fails over without losing the trace.',
    tag: 'router',
  },
  {
    n: '04',
    title: 'Observe',
    copy: 'Tokens, cost, latency and tool I/O land in one trace. Replay any run or export it to your SIEM.',
    tag: 'trace',
  },
]

const waterfall = [
  { label: 'gateway', time: '24ms', width: 6, hot: false },
  { label: 'router', time: '12ms', width: 3, hot: false },
  { label: 'model · large', time: '1.84s', width: 72, hot: true },
  { label: 'tool.zendesk()', time: '311ms', width: 15, hot: false },
  { label: 'response', time: '42ms', width: 4, hot: false },
]

function RunWaterfall() {
  return (
    <div className="border border-[#2b2b29] bg-[#0f0f0e]">
      <div className="flex items-center justify-between border-b border-[#2b2b29] px-4 py-3">
        <span className="micro flex items-center gap-2 text-[#cfcac2]">
          <span className="size-[5px] bg-orange live-dot" />
          Run 7f2a
        </span>
        <span className="micro text-[#8f8a82]">2.10s</span>
      </div>

      <div className="space-y-3 px-4 py-[clamp(16px,2vw,24px)]">
        {waterfall.map((row) => (
          <div key={row.label} className="grid grid-cols-[112px_minmax(0,1fr)_42px] items-center gap-3">
            <span className="micro text-[#8f8a82]">{row.label}</span>
            <span className="h-[7px] w-full bg-[#1c1c1a]">
              <span
                className={`block h-full ${row.hot ? 'bg-orange' : 'bg-[#4a463f]'}`}
                style={{ width: `${row.width}%` }}
              />
            </span>
            <span className={`micro text-right ${row.hot ? 'text-orange' : 'text-[#b8b2a8]'}`}>
              {row.time}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-[#2b2b29] px-4 py-3">
        <span className="micro text-[#8f8a82]">support-triage@v12</span>
        <span className="micro text-[#d6d0c7]">$0.0142 · 1,204 tokens</span>
      </div>
    </div>
  )
}

export function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="The lifecycle"
        title={
          <>
            From prompt
            <br />
            to production
            <br />
            in four moves.
          </>
        }
        copy="Define an agent, deploy it, let Signal route every run, then read the trace. No glue code between the steps."
        actions={
          <>
            <a href="/pricing" className="btn btn-dark">
              Start free
              <ArrowUpRight />
            </a>
            <a href="/runtime" className="btn btn-ghost">
              See the runtime
            </a>
          </>
        }
        visual={
          <FigureFrame caption="One agent run / five hops" note="Fig. 02">
            <FlowDiagram />
          </FigureFrame>
        }
      />

      <PageSection>
        <div className="px-[clamp(12px,1.05vw,14px)] py-[clamp(44px,5.6vw,84px)]">
          <SectionIntro
            eyebrow="The loop"
            title={
              <>
                Four moves.
                <br />
                No glue.
              </>
            }
            copy="Each step is one call or one command. Signal keeps the state between them, so your repository stays small."
          />

          <div className="mt-[clamp(28px,4vw,52px)] grid gap-px bg-rule sm:grid-cols-2 xl:grid-cols-4">
            {steps.map((step, i) => (
              <div
                key={step.n}
                className="reveal flex min-h-[clamp(200px,18vw,260px)] flex-col justify-between bg-paper p-[clamp(18px,1.8vw,26px)]"
                style={{ '--d': `${i * 80}ms` } as CSSProperties}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="stat-num font-mono text-[clamp(1.4rem,2vw,2rem)] text-ink-mute">
                      {step.n}
                    </span>
                    <span className="micro text-orange">{step.tag}</span>
                  </div>
                  <h3 className="display mt-[clamp(24px,3vw,40px)] text-[clamp(1.5rem,2.2vw,2.1rem)] text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-[280px] text-[clamp(12.5px,0.92vw,14px)] leading-relaxed text-ink-soft">
                    {step.copy}
                  </p>
                </div>
                <div className="mt-6 h-px bg-rule" />
              </div>
            ))}
          </div>
        </div>
      </PageSection>

      <PageSection dark>
        <div className="grid gap-[clamp(28px,4vw,56px)] px-[clamp(12px,1.05vw,14px)] py-[clamp(46px,6.4vw,92px)] lg:grid-cols-[0.94fr_1.06fr] lg:items-center">
          <div className="reveal">
            <SectionIntro
              dark
              eyebrow="Inside a run"
              title={
                <>
                  One trace.
                  <br />
                  Every hop.
                </>
              }
              copy="Routing, model calls and tools share one timeline. If something goes wrong at hop three, you do not have to reconstruct the story from four log streams."
            />

            <div className="mt-[clamp(20px,2.8vw,34px)] flex flex-wrap gap-2">
              {['Budget enforced', 'Trace sealed', 'Replay ready'].map((label) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 border border-[#2b2b29] px-2.5 py-1.5 text-[11px] text-[#c9c3ba]"
                >
                  <CheckIcon size={10} className="text-orange" />
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div className="reveal" style={{ '--d': '120ms' } as CSSProperties}>
            <RunWaterfall />
          </div>
        </div>
      </PageSection>

      <PageCta
        title={
          <>
            Your first trace
            <br />
            is ten minutes away.
          </>
        }
        copy="Install the SDK, point Signal at one agent, and watch the first run land. The free plan includes everything you need to test the loop."
      />
    </>
  )
}
