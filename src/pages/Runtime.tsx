import { useState } from 'react'
import { ArrowUpRight } from '../components/Icons'
import { CapacityBars, ComplianceGauge, IsolationGrid } from '../components/Diagrams'
import {
  FeatureCard,
  PageCta,
  PageHero,
  PageSection,
  SectionIntro,
} from '../components/Page'
import { StackScene } from '../components/StackScene'
import { STACK_LAYERS } from '../lib/stack'
import { useInView } from '../lib/hooks'

const N = STACK_LAYERS.length

function RuntimeStackHero() {
  const [active, setActive] = useState(N - 1)
  const [ref, seen] = useInView<HTMLDivElement>(0.2)

  return (
    <div ref={ref} className="border border-rule bg-[#f7f4ee]">
      <div className="flex items-center justify-between border-b border-rule px-3 py-2">
        <span className="micro text-ink-mute">Stack / live</span>
        <span className="micro flex items-center gap-2 text-ink-mute">
          <span className="size-[4px] bg-orange live-dot" />
          05 layers
        </span>
      </div>

      <div className="px-[clamp(4px,1vw,12px)] pt-2">
        <StackScene active={active} seen={seen} />
      </div>

      <div className="grid grid-cols-5 border-t border-rule">
        {STACK_LAYERS.map((layer, i) => {
          const hot = active === i
          return (
            <button
              key={layer.id}
              type="button"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              aria-pressed={hot}
              className={`flex min-w-0 flex-col items-center gap-1 border-rule px-1 py-2.5 transition-colors ${
                i === 0 ? '' : 'border-l'
              } ${hot ? 'bg-[#efe9df] text-orange-text' : 'text-ink-mute hover:bg-[#f1ece3]'}`}
            >
              <span className="micro text-[8px] leading-none">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="micro truncate text-[8px] leading-none">{layer.name}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

const cards = [
  {
    title: 'Isolation',
    copy: 'Every run gets a fresh microVM with its own filesystem, network rules and CPU ceiling.',
    art: <IsolationGrid />,
  },
  {
    title: 'Elastic scale',
    copy: 'Capacity follows traffic. Run one agent or a million without re-architecting the queue.',
    art: <CapacityBars />,
  },
  {
    title: 'Governed by default',
    copy: 'Budgets, permissions and audit trails are applied at the plane, not bolted on per agent.',
    art: <ComplianceGauge />,
  },
]

const meta = [
  { label: 'Cold start', value: '40 ms' },
  { label: 'Uptime', value: '99.99%' },
  { label: 'Regions', value: '12' },
]

export function RuntimePage() {
  return (
    <>
      <PageHero
        eyebrow="The stack"
        title={
          <>
            Five layers.
            <br />
            One runtime.
          </>
        }
        copy="Sandboxes, routing, memory and policy live in one plane. Select a layer to see what it does — then let your agent use it without a single line of glue."
        actions={
          <>
            <a href="/docs" className="btn btn-dark">
              Read the docs
              <ArrowUpRight />
            </a>
            <a href="/pricing" className="btn btn-ghost">
              Start free
            </a>
          </>
        }
        visual={<RuntimeStackHero />}
      />

      <PageSection>
        <div className="px-[clamp(12px,1.05vw,14px)] py-[clamp(44px,5.6vw,84px)]">
          <div className="grid gap-[clamp(28px,4vw,56px)] lg:grid-cols-[1.28fr_0.72fr]">
            <div>
              <SectionIntro
                eyebrow="Layer by layer"
                title="What sits between the call and the customer."
                copy="The same runtime powers Signal Cloud and every self-hosted deployment. Nothing changes in your agent when you move."
              />

              <div className="mt-[clamp(24px,3.4vw,44px)] border-b border-rule">
                {STACK_LAYERS.map((layer, i) => ({ layer, i }))
                  .reverse()
                  .map(({ layer, i }) => (
                    <div
                      key={layer.id}
                      className="grid grid-cols-[34px_minmax(0,1fr)] gap-x-3 gap-y-1 border-t border-rule py-[clamp(14px,1.5vw,20px)] sm:grid-cols-[34px_150px_minmax(0,1fr)]"
                    >
                      <span className="micro pt-[3px] text-orange-text">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <div className="text-[clamp(13.5px,1.05vw,16px)] font-medium tracking-[-0.015em] text-ink">
                          {layer.name}
                        </div>
                        <div className="micro mt-1 text-ink-mute">{layer.tag}</div>
                      </div>
                      <p className="col-start-2 text-[clamp(12px,0.9vw,14px)] leading-relaxed text-ink-soft sm:col-start-3">
                        {layer.desc}
                      </p>
                    </div>
                  ))}
              </div>
            </div>

            <aside className="reveal self-start border border-rule bg-[#fbfaf7] p-[clamp(18px,2vw,28px)]">
              <span className="micro text-ink-mute">Runtime / at a glance</span>
              <div className="mt-6">
                {meta.map((item, i) => (
                  <div
                    key={item.label}
                    className={`flex items-baseline justify-between border-rule py-4 ${
                      i === 0 ? 'border-t' : ''
                    } border-b`}
                  >
                    <span className="micro text-ink-mute">{item.label}</span>
                    <span className="stat-num font-mono text-[clamp(1.4rem,2.2vw,2rem)] text-ink">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-[clamp(12.5px,0.92vw,14px)] leading-relaxed text-ink-soft">
                Layer behaviour is identical on Cloud and Enterprise. Choose the
                control plane, keep the runtime contract.
              </p>
              <a
                href="/docs"
                className="group mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-ink underline decoration-[#c8c1b5] underline-offset-4 hover:text-orange hover:decoration-orange"
              >
                Runtime reference
                <ArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </aside>
          </div>
        </div>
      </PageSection>

      <PageSection>
        <div className="px-[clamp(12px,1.05vw,14px)] py-[clamp(44px,5.6vw,84px)]">
          <SectionIntro
            eyebrow="Under the plane"
            title="Isolation, scale and governance, together."
            copy="The parts that usually become platform projects are already here."
          />
          <div className="mt-[clamp(26px,3.6vw,48px)] grid gap-3 md:grid-cols-3">
            {cards.map((card, i) => (
              <FeatureCard
                key={card.title}
                title={card.title}
                copy={card.copy}
                art={card.art}
                delay={i * 80}
              />
            ))}
          </div>
        </div>
      </PageSection>

      <PageCta
        title={
          <>
            Put the runtime
            <br />
            under your agents.
          </>
        }
        copy="Route one agent through Signal and keep the rest of your stack as it is. Rollback is one command."
        primary={{ label: 'Start free', href: '/pricing' }}
        secondary={{ label: 'Read the docs', href: '/docs' }}
      />
    </>
  )
}
