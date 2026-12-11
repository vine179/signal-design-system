import { useEffect, useState, type CSSProperties } from 'react'
import { ArrowUpRight, CheckIcon } from '../components/Icons'
import { DotMark, FigureFrame, PageCta, PageHero, PageSection, SectionIntro } from '../components/Page'
import { useReducedMotion } from '../lib/hooks'

const categories = [
  {
    title: 'SDK',
    copy: 'TypeScript and Python clients, typed tools, streaming helpers.',
    links: ['Install the SDK', 'Define an agent'],
  },
  {
    title: 'API',
    copy: 'HTTP and streaming endpoints for runs, agents, traces and budgets.',
    links: ['Run reference', 'Streaming responses'],
  },
  {
    title: 'CLI',
    copy: 'Deploy, roll back and tail traces from the terminal.',
    links: ['signal deploy', 'signal logs'],
  },
  {
    title: 'Guides',
    copy: 'Routing policies, budget guardrails and self-hosted installs.',
    links: ['Route models', 'Self-host Signal'],
  },
]

const endpoints = [
  { method: 'POST', path: '/v1/runs', desc: 'Start a run with an agent version and input.' },
  { method: 'GET', path: '/v1/runs/:id', desc: 'Fetch status, output and sealed trace metadata.' },
  { method: 'POST', path: '/v1/agents', desc: 'Register an agent definition and its tool surface.' },
  { method: 'GET', path: '/v1/traces/:id', desc: 'Stream every hop, token and tool call in order.' },
]

const steps = [
  {
    n: '01',
    title: 'Install',
    copy: 'Add the SDK to an existing Node project. TypeScript types are included.',
    code: 'npm install @signal/sdk',
  },
  {
    n: '02',
    title: 'Define',
    copy: 'Describe the agent, its tools, model route and per-run budget.',
    code: "import { agent } from '@signal/sdk'\n\nexport default agent({\n  name: 'support-triage',\n})",
  },
  {
    n: '03',
    title: 'Deploy',
    copy: 'Ship a version and call it from your app. Rollback is instant.',
    code: 'npx signal deploy ./agent.ts',
  },
]

const terminalLines = [
  { text: 'npm install @signal/sdk' },
  { text: 'signal init support-triage', note: 'agent.ts' },
  { text: 'signal deploy ./agent.ts', note: 'v12 live' },
]

const terminalStarts = terminalLines.map((_, i) =>
  terminalLines.slice(0, i).reduce((n, line) => n + line.text.length, 0),
)
const terminalTotal = terminalLines.reduce((n, line) => n + line.text.length, 0)
const terminalBreaks = terminalStarts.map((start, i) => start + terminalLines[i].text.length)

function QuickstartTerminal() {
  const reduced = useReducedMotion()
  const [typed, setTyped] = useState(0)
  const shown = reduced ? terminalTotal : typed

  useEffect(() => {
    if (reduced || shown >= terminalTotal) return

    const pause = terminalBreaks.includes(shown)
    const id = window.setTimeout(
      () => setTyped((n) => Math.min(terminalTotal, n + 1)),
      pause ? 480 : 26 + Math.random() * 34,
    )
    return () => window.clearTimeout(id)
  }, [shown, reduced])

  const done = shown >= terminalTotal

  return (
    <FigureFrame caption="Quickstart / zsh" note="SDK v12.4">
      <div className="border border-[#2b2b29] bg-[#0f0f0e]">
        <span className="sr-only">
          Quickstart commands: npm install @signal/sdk; signal init
          support-triage, writes agent.ts; signal deploy ./agent.ts, version v12
          live.
        </span>

        <div
          aria-hidden="true"
          className="flex items-center justify-between border-b border-[#2b2b29] px-4 py-3"
        >
          <span className="flex items-center gap-1.5">
            <span className="size-[6px] rounded-full bg-[#3a3733]" />
            <span className="size-[6px] rounded-full bg-[#3a3733]" />
            <span className="size-[6px] rounded-full bg-orange" />
          </span>
          <span className="micro text-[#8f8a82]">quickstart.sh</span>
        </div>

        <div
          aria-hidden="true"
          className="space-y-3 px-4 py-[clamp(16px,2vw,24px)] font-mono text-[clamp(10px,0.82vw,12px)] leading-relaxed"
        >
          {terminalLines.map((line, i) => {
            const start = terminalStarts[i]
            const local = Math.max(0, Math.min(line.text.length, shown - start))
            const lineDone = shown >= start + line.text.length
            const current = shown >= start && shown < start + line.text.length

            return (
              <div
                key={line.text}
                className={shown >= start ? '' : 'invisible'}
              >
                <div className="flex gap-2">
                  <span className="text-orange">$</span>
                  <span className="text-[#e6e1d9]">
                    {line.text.slice(0, local)}
                    {current && (
                      <span className="ml-0.5 inline-block h-[1em] w-[6px] translate-y-[1px] animate-pulse bg-[#e6e1d9]" />
                    )}
                  </span>
                </div>
                {line.note && (
                  <div
                    className={`mt-1 flex items-center gap-1.5 pl-4 text-[#8f8a82] ${
                      lineDone ? '' : 'invisible'
                    }`}
                  >
                    <CheckIcon size={9} className="text-orange" />
                    {line.note}
                  </div>
                )}
                {i === terminalLines.length - 1 && (
                  <div
                    className={`mt-1 flex items-center gap-1.5 pl-4 text-[#8f8a82] ${
                      done ? '' : 'invisible'
                    }`}
                  >
                    <span className="size-[4px] bg-orange live-dot" />
                    support-triage@v12 live
                  </div>
                )}
              </div>
            )
          })}
          <div
            className={`flex gap-2 pt-1 text-[#8f8a82] ${
              done ? '' : 'invisible'
            }`}
          >
            <span>$</span>
            <span className="inline-block h-[13px] w-[7px] animate-pulse bg-[#e6e1d9]" />
          </div>
        </div>
      </div>
    </FigureFrame>
  )
}

export function DocsPage() {
  return (
    <>
      <PageHero
        eyebrow="Documentation"
        title={
          <>
            Ship your first
            <br />
            agent in ten
            <br />
            minutes.
          </>
        }
        copy="Install the SDK, define a route and budget, then deploy. The same API works on Signal Cloud and inside your own VPC."
        actions={
          <>
            <a href="#quickstart" className="btn btn-dark">
              Quickstart
              <ArrowUpRight />
            </a>
            <a href="#reference" className="btn btn-ghost">
              API reference
            </a>
          </>
        }
        visual={<QuickstartTerminal />}
      />

      <PageSection>
        <div className="px-[clamp(12px,1.05vw,14px)] py-[clamp(44px,5.6vw,84px)]">
          <SectionIntro
            eyebrow="Browse"
            title="Start where your problem lives."
            copy="Reference material for the SDK, the HTTP API and the command line, plus the guides we wish every team read first."
          />

          <div className="mt-[clamp(26px,3.6vw,48px)] grid gap-px bg-rule sm:grid-cols-2">
            {categories.map((cat, i) => (
              <article
                key={cat.title}
                className="reveal flex min-h-[clamp(150px,14vw,190px)] flex-col justify-between bg-paper p-[clamp(18px,1.8vw,26px)]"
                style={{ '--d': `${i * 70}ms` } as CSSProperties}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="micro text-ink">{cat.title}</h3>
                    <DotMark className="text-[#6f6a64]" />
                  </div>
                  <p className="mt-3 max-w-[320px] text-[clamp(12.5px,0.92vw,14px)] leading-relaxed text-ink-soft">
                    {cat.copy}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                  {cat.links.map((link) => (
                    <a
                      key={link}
                      href="#reference"
                      className="group inline-flex items-center gap-1 text-[12px] font-medium text-ink hover:text-orange"
                    >
                      {link}
                      <ArrowUpRight size={11} className="text-ink-mute group-hover:text-orange" />
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </PageSection>

      <PageSection id="quickstart">
        <div className="px-[clamp(12px,1.05vw,14px)] py-[clamp(44px,5.6vw,84px)]">
          <SectionIntro
            eyebrow="Quickstart"
            title="Three commands to a live agent."
            copy="The snippet below is the whole contract. Signal handles the rest at the control plane."
          />

          <div className="mt-[clamp(24px,3.4vw,44px)] grid gap-px bg-rule lg:grid-cols-3">
            {steps.map((step, i) => (
              <div
                key={step.n}
                className="reveal flex flex-col bg-paper p-[clamp(18px,1.8vw,26px)]"
                style={{ '--d': `${i * 80}ms` } as CSSProperties}
              >
                <div className="flex items-center justify-between">
                  <span className="stat-num font-mono text-[clamp(1.3rem,1.8vw,1.7rem)] text-ink-mute">
                    {step.n}
                  </span>
                  <span className="micro text-ink-mute">{step.title}</span>
                </div>
                <p className="mt-4 text-[clamp(12.5px,0.92vw,14px)] leading-relaxed text-ink-soft">
                  {step.copy}
                </p>
                <pre className="mt-5 overflow-x-auto border border-rule bg-[#f8f5ef] px-3 py-3 font-mono text-[10.5px] leading-relaxed text-ink">
                  <code>{step.code}</code>
                </pre>
              </div>
            ))}
          </div>
        </div>
      </PageSection>

      <PageSection id="reference">
        <div className="grid gap-[clamp(28px,4vw,56px)] px-[clamp(12px,1.05vw,14px)] py-[clamp(44px,5.6vw,84px)] lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <SectionIntro
              eyebrow="API"
              title="Four endpoints. Every hop."
              copy="A small surface area on purpose. Everything the runtime does is addressable over HTTP."
            />

            <div className="mt-[clamp(22px,3vw,36px)] border-b border-rule">
              {endpoints.map((row, i) => (
                <div
                  key={row.path}
                  className={`grid grid-cols-[52px_minmax(0,1fr)] gap-x-3 gap-y-1 border-t border-rule py-3.5 sm:grid-cols-[52px_180px_minmax(0,1fr)] ${
                    i === 0 ? '' : ''
                  }`}
                >
                  <span
                    className={`micro self-start pt-[2px] ${
                      row.method === 'POST' ? 'text-orange-text' : 'text-ink-mute'
                    }`}
                  >
                    {row.method}
                  </span>
                  <code className="font-mono text-[clamp(11px,0.9vw,13px)] text-ink">
                    {row.path}
                  </code>
                  <p className="col-start-2 text-[clamp(11.5px,0.86vw,13px)] leading-snug text-ink-soft sm:col-start-3">
                    {row.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <aside className="reveal self-start border border-rule bg-[#fbfaf7] p-[clamp(18px,2vw,26px)]">
            <span className="micro text-ink-mute">Reference / status</span>
            <div className="mt-5">
              {[
                ['API', 'v2'],
                ['SDK', 'v12.4'],
                ['OpenAPI', '3.1'],
                ['Region', 'eu-west-1'],
              ].map(([label, value], i) => (
                <div
                  key={label}
                  className={`flex items-baseline justify-between border-rule py-3 text-[12px] ${
                    i === 0 ? 'border-t' : ''
                  } border-b`}
                >
                  <span className="micro text-ink-mute">{label}</span>
                  <span className="font-mono text-ink-soft">{value}</span>
                </div>
              ))}
            </div>
            <p className="mt-5 text-[clamp(12px,0.9vw,13.5px)] leading-relaxed text-ink-soft">
              Versioned, backwards-compatible and documented with runnable
              examples. No SDK lock-in: the HTTP API is the contract.
            </p>
            <a
              href="mailto:hello@signal.dev"
              className="group mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-ink underline decoration-[#c8c1b5] underline-offset-4 hover:text-orange hover:decoration-orange"
            >
              Ask a question
              <ArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </aside>
        </div>
      </PageSection>

      <PageCta
        eyebrow="Need a hand?"
        title={
          <>
            Stuck on
            <br />
            a first run?
          </>
        }
        copy="Send the trace ID. A runtime engineer will read it and reply with the fix, usually within a business day."
        primary={{ label: 'Read the quickstart', href: '/docs#quickstart' }}
        secondary={{ label: 'Email the team', href: 'mailto:hello@signal.dev' }}
      />
    </>
  )
}
