import { ArrowUpRight } from '../components/Icons'
import {
  CapacityBars,
  ClarityBoard,
  ComplianceGauge,
  CostBars,
  PerformanceTrace,
} from '../components/Diagrams'
import {
  FeatureCard,
  PageCta,
  PageHero,
  PageSection,
  SectionIntro,
} from '../components/Page'

const cards = [
  {
    title: 'Cost tracking',
    copy: 'Total token spend per agent, per team, per workflow. Know exactly what your AI workforce costs.',
    art: <CostBars />,
  },
  {
    title: 'Compliance metrics',
    copy: 'SOC 2-aligned reporting. Automated posture snapshots. Always audit-ready.',
    art: <ComplianceGauge />,
  },
  {
    title: 'Performance trends',
    copy: 'Run times, success rates, escalation frequency. Spot drift before it becomes a problem.',
    art: <PerformanceTrace />,
  },
  {
    title: 'Capacity modeling',
    copy: 'See where your runtime is saturated and where there is room to expand. Plan intelligently.',
    art: <CapacityBars />,
  },
]

const ledger = [
  { time: '00.000', event: 'request accepted · support-triage@v12', status: 'OK' },
  { time: '00.024', event: 'router → large model · budget check', status: 'OK' },
  { time: '00.311', event: 'tool.zendesk() · ticket #4821', status: 'OK' },
  { time: '01.804', event: 'model response streamed · 1,204 tokens', status: 'OK' },
  { time: '01.816', event: 'trace sealed · cost $0.0142', status: 'OK' },
]

export function ProductPage() {
  return (
    <>
      <PageHero
        eyebrow="The product"
        title={
          <>
            Clarity for
            <br />
            every agent <br />
            you run.
          </>
        }
        copy="One place to see cost, compliance, performance and capacity across your whole AI workforce — not just what happened inside a single run."
        actions={
          <>
            <a href="/pricing" className="btn btn-dark">
              Start free
              <ArrowUpRight />
            </a>
            <a href="/runtime" className="btn btn-ghost">
              Explore the runtime
            </a>
          </>
        }
        visual={
          <ClarityBoard
            art={[
              <CostBars key="cost" />,
              <ComplianceGauge key="compliance" />,
              <PerformanceTrace key="performance" />,
              <CapacityBars key="capacity" />,
            ]}
          />
        }
      />

      <PageSection>
        <div className="px-[clamp(12px,1.05vw,14px)] py-[clamp(44px,5.6vw,84px)]">
          <SectionIntro
            eyebrow="Org-wide visibility"
            title={
              <>
                Not just control.
                <br />
                Clarity.
              </>
            }
            copy="Signal surfaces patterns no single run can show on its own — the spend, drift and headroom hiding between agents."
          />

          <div className="mt-[clamp(28px,4vw,52px)] grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {cards.map((card, i) => (
              <FeatureCard
                key={card.title}
                title={card.title}
                copy={card.copy}
                art={card.art}
                delay={i * 70}
              />
            ))}
          </div>
        </div>
      </PageSection>

      <PageSection>
        <div className="grid gap-[clamp(28px,4vw,56px)] px-[clamp(12px,1.05vw,14px)] py-[clamp(44px,5.6vw,84px)] lg:grid-cols-[0.86fr_1.14fr] lg:items-center">
          <SectionIntro
            eyebrow="One system of record"
            title="Every run, from request to receipt."
            copy="Signal writes one trace across the router, the sandbox, every tool call and the model response. Costs and policy checks land in the same ledger, so you can answer “what happened?” without stitching logs together."
          >
            <ul className="mt-[clamp(20px,2.6vw,32px)] max-w-[400px]">
              {[
                'One trace per run, across every service',
                'Cost and latency attributed to the agent',
                'Replayable input, output and tool state',
              ].map((point, i) => (
                <li
                  key={point}
                  className={`flex items-baseline gap-3 border-rule py-3 text-[clamp(12.5px,0.98vw,14.5px)] text-ink-soft ${
                    i === 0 ? 'border-t' : ''
                  } border-b`}
                >
                  <span className="micro shrink-0 text-orange">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </SectionIntro>

          <div className="reveal border border-rule bg-[#fbfaf7]">
            <div className="flex items-center justify-between border-b border-rule px-4 py-3">
              <span className="micro flex items-center gap-2 text-ink-soft">
                <span className="size-[4px] bg-orange live-dot" />
                Live trace
              </span>
              <span className="micro text-ink-mute">support-triage</span>
            </div>
            <div className="px-4">
              {ledger.map((row, i) => (
                <div
                  key={row.time}
                  className={`grid grid-cols-[52px_minmax(0,1fr)_28px] items-center gap-3 py-[clamp(10px,1.1vw,14px)] ${
                    i === 0 ? '' : 'border-t border-rule/70'
                  }`}
                >
                  <span className="micro tabular-nums text-ink-mute">{row.time}</span>
                  <span className="text-[clamp(10.5px,0.82vw,12px)] leading-snug text-ink-soft">
                    {row.event}
                  </span>
                  <span className="micro text-orange">{row.status}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-rule px-4 py-3">
              <span className="micro text-ink-mute">7f2a · sealed</span>
              <span className="micro text-ink-soft">$0.0142 / run</span>
            </div>
          </div>
        </div>
      </PageSection>

      <PageCta
        title={
          <>
            See your agents
            <br />
            clearly.
          </>
        }
        copy="Connect one agent and Signal maps the rest. Start on the free Developer plan, no credit card required."
      />
    </>
  )
}
