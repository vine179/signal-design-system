import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  ArrowUpRight,
  Asterisk,
  CheckIcon,
  CloseIcon,
  CopyIcon,
  HexbyteMark,
  LoomstackMark,
  MenuIcon,
  NoTraceIcon,
  ParcelMark,
  PixelSpark,
  QuantaMark,
  RelaylaneMark,
  RespondIcon,
  RetrieveIcon,
  ToolCallIcon,
  VerifyIcon,
} from '../components/Icons'
import {
  CapacityBars,
  ClarityBoard,
  ComplianceGauge,
  CostBars,
  FlowDiagram,
  IsolationGrid,
  PerformanceTrace,
  SpendCurve,
  SpendPill,
} from '../components/Diagrams'
import {
  DotMark,
  FeatureCard,
  FigureFrame,
  PageHero,
  PageSection,
} from '../components/Page'
import { StackScene } from '../components/StackScene'
import { STACK_LAYERS } from '../lib/stack'
import { useInView } from '../lib/hooks'

/* ------------------------------------------------------------------ docs chrome */

const toc = [
  {
    label: 'Foundations',
    links: [
      ['Color', 'color'],
      ['Typography', 'typography'],
      ['Layout & spacing', 'layout'],
      ['Motion', 'motion'],
    ],
  },
  {
    label: 'Assets',
    links: [
      ['Icons & marks', 'icons'],
      ['Illustrations', 'illustrations'],
      ['Fonts', 'fonts'],
    ],
  },
  {
    label: 'Components',
    links: [
      ['Inventory', 'inventory'],
      ['Buttons', 'buttons'],
      ['Labels & links', 'labels'],
      ['Cards & figures', 'cards'],
      ['Data display', 'data'],
      ['Accordion', 'accordion'],
      ['Stack scene', 'stack'],
    ],
  },
  {
    label: 'Patterns & usage',
    links: [
      ['Page patterns', 'patterns'],
      ['Imports', 'imports'],
      ['Tokens & theme', 'tokens'],
      ['Accessibility', 'accessibility'],
      ['Extending', 'extending'],
    ],
  },
] as const

const mobileToc = [
  ['Color', 'color'],
  ['Type', 'typography'],
  ['Assets', 'icons'],
  ['Components', 'inventory'],
  ['Patterns', 'patterns'],
  ['Usage', 'imports'],
] as const

function DocBlock({
  id,
  kicker,
  title,
  copy,
  children,
}: {
  id: string
  kicker: string
  title: string
  copy: string
  children?: ReactNode
}) {
  return (
    <section
      id={id}
      className="border-t border-rule px-[clamp(14px,1.6vw,26px)] py-[clamp(28px,3.6vw,46px)] first:border-t-0"
    >
      <span className="micro inline-flex items-center gap-2 text-ink-mute">
        <span className="size-[3px] bg-orange" aria-hidden="true" />
        {kicker}
      </span>
      <h2 className="display mt-3 text-[clamp(1.55rem,2.4vw,2.1rem)] text-ink">
        {title}
      </h2>
      <p className="mt-2 max-w-[560px] text-[clamp(12.5px,0.95vw,14px)] leading-relaxed text-ink-soft">
        {copy}
      </p>
      {children && <div className="mt-[clamp(20px,2.4vw,30px)]">{children}</div>}
    </section>
  )
}

function Demo({
  label,
  note,
  children,
  className = '',
}: {
  label: string
  note?: string
  children: ReactNode
  className?: string
}) {
  return (
    <div className={`border border-rule bg-[#fbfaf7] ${className}`}>
      <div className="flex items-center justify-between gap-4 border-b border-rule px-3 py-2">
        <span className="micro text-ink-mute">{label}</span>
        {note && <span className="micro text-ink-mute">{note}</span>}
      </div>
      <div className="p-[clamp(14px,1.6vw,24px)]">{children}</div>
    </div>
  )
}

function Snippet({
  title,
  code,
  note,
}: {
  title: string
  code: string
  note?: string
}) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="mt-3 border border-[#2b2b29] bg-[#0f0f0e]">
      <div className="flex items-center justify-between gap-3 border-b border-[#2b2b29] px-3 py-2">
        <span className="micro flex items-center gap-2 text-[#b8b2a8]">
          {note && <span className="size-[4px] bg-orange" aria-hidden="true" />}
          {title}
        </span>
        <button
          type="button"
          onClick={copy}
          className="micro flex items-center gap-1.5 border border-[#33312e] px-2 py-1 text-[#cfcac2] transition-colors hover:border-[#5a554d] hover:text-[#f6f3ed]"
        >
          {copied ? (
            <CheckIcon size={10} className="text-orange" />
          ) : (
            <CopyIcon size={10} />
          )}
          {copied ? 'Copied' : 'Copy'}
        </button>
        <span className="sr-only" aria-live="polite">
          {copied ? 'Code copied to clipboard' : ''}
        </span>
      </div>
      <pre className="overflow-x-auto px-3 py-[clamp(12px,1.5vw,18px)] font-mono text-[clamp(10px,0.82vw,12px)] leading-[1.7] text-[#e6e1d9]">
        <code>{code}</code>
      </pre>
    </div>
  )
}

/* ------------------------------------------------------------------ assets data */

const colors = [
  { name: 'Paper', token: 'paper', hex: '#f4f1eb', use: 'Page surface' },
  { name: 'Paper 2', token: 'paper-2', hex: '#efeae2', use: 'Tint blocks' },
  { name: 'Ink', token: 'ink', hex: '#0e0e0e', use: 'Primary text' },
  { name: 'Ink soft', token: 'ink-soft', hex: '#57534e', use: 'Body copy' },
  { name: 'Ink mute', token: 'ink-mute', hex: '#6f6a64', use: 'Metadata' },
  { name: 'Rule', token: 'rule', hex: '#e0dbd2', use: 'Hairlines' },
  { name: 'Orange', token: 'orange', hex: '#ff4d00', use: 'Accent marks' },
  { name: 'Orange deep', token: 'orange-deep', hex: '#e84500', use: 'Hover accent' },
  { name: 'Orange ink', token: 'orange-ink', hex: '#ee4700', use: 'Large accent type' },
  { name: 'Orange text', token: 'orange-text', hex: '#b83a00', use: 'Small accent text' },
  { name: 'Dark', token: 'dark', hex: '#0b0b0b', use: 'Dark sections' },
  { name: 'Dark 2', token: 'dark-2', hex: '#151515', use: 'Dark panels' },
  { name: 'Dark line', token: 'dark-line', hex: '#262626', use: 'Dark hairline' },
  { name: 'Dark mute', token: 'dark-mute', hex: '#8c8880', use: 'Dark metadata' },
]

const typeRows = [
  {
    role: 'Display',
    family: 'Inter Tight · 500',
    size: 'clamp(2rem, 3.55vw, 3.35rem)',
    tracking: '−0.043em',
    className: 'display text-[clamp(1.7rem,3.2vw,2.6rem)]',
    sample: 'Clarity for every agent.',
  },
  {
    role: 'Body copy',
    family: 'Inter Tight · 400',
    size: 'clamp(15px, 1.24vw, 18.5px)',
    tracking: '−0.005em',
    className: 'copy max-w-[380px] text-[clamp(13px,1.1vw,15.5px)]',
    sample: 'One trace across the router, the sandbox and every tool call.',
  },
  {
    role: 'Micro label',
    family: 'JetBrains Mono · 500',
    size: 'clamp(9px, 0.78vw, 11px)',
    tracking: '0.115em · uppercase',
    className: 'micro text-ink-soft',
    sample: 'Cost / Compliance / Capacity',
  },
  {
    role: 'Numeric',
    family: 'JetBrains Mono · 500',
    size: 'contextual',
    tracking: '−0.05em · tabular',
    className: 'stat-num font-mono text-[clamp(1.4rem,2.2vw,2rem)] text-ink',
    sample: '12,408,224',
  },
]

const spacing = [4, 8, 12, 16, 24, 32, 48, 64, 96]

const motionRows = [
  ['Buttons & links', '250 ms', 'background, colour, border, transform'],
  ['Reveal on view', '900 ms + 120 ms stagger', 'opacity and 18px rise'],
  ['Live indicators', '2.6 s loop', 'opacity pulse'],
  ['Stack float', '9 s / 12 s loop', 'translateY 0 → −7px'],
]

const iconAssets = [
  { name: 'Asterisk', node: <Asterisk size={20} /> },
  { name: 'PixelSpark', node: <PixelSpark size={20} /> },
  { name: 'ArrowUpRight', node: <ArrowUpRight size={18} /> },
  { name: 'CopyIcon', node: <CopyIcon size={18} /> },
  { name: 'CheckIcon', node: <CheckIcon size={18} /> },
  { name: 'RetrieveIcon', node: <RetrieveIcon size={18} /> },
  { name: 'ToolCallIcon', node: <ToolCallIcon size={18} /> },
  { name: 'VerifyIcon', node: <VerifyIcon size={18} /> },
  { name: 'RespondIcon', node: <RespondIcon size={18} /> },
  { name: 'NoTraceIcon', node: <NoTraceIcon size={20} /> },
  { name: 'RelaylaneMark', node: <RelaylaneMark size={19} /> },
  { name: 'QuantaMark', node: <QuantaMark size={18} /> },
  { name: 'HexbyteMark', node: <HexbyteMark size={19} /> },
  { name: 'LoomstackMark', node: <LoomstackMark size={19} /> },
  { name: 'ParcelMark', node: <ParcelMark size={18} /> },
  { name: 'MenuIcon', node: <MenuIcon size={19} /> },
  { name: 'CloseIcon', node: <CloseIcon size={19} /> },
]

const illustrations = [
  { name: 'CostBars', use: 'Token spend per agent', node: <CostBars /> },
  { name: 'ComplianceGauge', use: 'Health and posture', node: <ComplianceGauge /> },
  { name: 'PerformanceTrace', use: 'Run latency and drift', node: <PerformanceTrace /> },
  { name: 'CapacityBars', use: 'Saturation by region', node: <CapacityBars /> },
  { name: 'FlowDiagram', use: 'One request, five hops', node: <FlowDiagram /> },
  { name: 'SpendCurve', use: 'Signal vs. glue spend', node: <SpendCurve /> },
  { name: 'IsolationGrid', use: 'One microVM per run', node: <IsolationGrid /> },
]

const inventory = [
  ['PageHero', 'components/Page.tsx', 'Subpage opening block: eyebrow, title, copy, actions, visual'],
  ['PageSection', 'components/Page.tsx', 'Railed section shell, light or dark'],
  ['SectionIntro', 'components/Page.tsx', 'Eyebrow, heading and supporting copy'],
  ['FeatureCard', 'components/Page.tsx', 'Bordered card with a technical diagram'],
  ['FigureFrame', 'components/Page.tsx', 'Captioned figure with corner marks'],
  ['PageCta', 'components/Page.tsx', 'Closing dark call to action'],
  ['DotMark', 'components/Page.tsx', '16-dot matrix mark'],
  ['Nav / Footer', 'components/Nav.tsx · Footer.tsx', 'Global navigation and footer'],
  ['StackScene', 'components/StackScene.tsx', 'Five-layer isometric runtime model'],
  ['Diagrams', 'components/Diagrams.tsx', 'Nine line-art data illustrations'],
  ['Primitives', 'index.css', '.btn, .micro, .display, .copy, .row, .rail, .col'],
]

/* ------------------------------------------------------------------ hero specimen */

function HeroSpecimen() {
  return (
    <div className="border border-rule bg-[#f7f4ee]">
      <div className="flex items-center justify-between border-b border-rule px-3 py-2">
        <span className="micro text-ink-mute">System / specimen</span>
        <span className="micro flex items-center gap-2 text-ink-mute">
          <span className="live-dot size-[4px] bg-orange" aria-hidden="true" />
          v1.0
        </span>
      </div>

      <div className="space-y-[clamp(16px,2vw,24px)] p-[clamp(14px,1.8vw,22px)]">
        <div className="grid h-14 grid-cols-6 overflow-hidden border border-rule">
          {['#f4f1eb', '#efeae2', '#e0dbd2', '#57534e', '#0e0e0e', '#ff4d00'].map(
            (hex) => (
              <span key={hex} style={{ background: hex }} aria-hidden="true" />
            ),
          )}
        </div>

        <div className="flex items-end justify-between gap-4 border-b border-rule pb-[clamp(14px,1.8vw,20px)]">
          <span className="display text-[clamp(3.2rem,6vw,4.6rem)] leading-[0.8] text-ink">
            Aa
          </span>
          <div className="text-right">
            <div className="micro text-ink-mute">Inter Tight / JetBrains Mono</div>
            <div className="mt-1.5 text-[clamp(10.5px,0.85vw,12px)] leading-snug text-ink-soft">
              One type scale, one grid,
              <br />
              one accent.
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="micro border border-rule bg-paper px-2 py-1.5 text-ink-soft">
            Runtime
          </span>
          <span className="micro border border-[#d8cec0] bg-[#fbf7f0] px-2 py-1.5 text-orange-text">
            Team
          </span>
          <span className="micro inline-flex items-center gap-1.5 bg-ink px-2 py-1.5 text-[#f6f3ed]">
            Start free
            <ArrowUpRight size={10} />
          </span>
        </div>

        <div className="grid grid-cols-5 border border-rule bg-paper">
          {[
            <Asterisk key="a" size={17} />,
            <PixelSpark key="b" size={17} />,
            <ArrowUpRight key="c" size={15} />,
            <CheckIcon key="d" size={15} />,
            <VerifyIcon key="e" size={15} />,
          ].map((node, i) => (
            <span
              key={i}
              className={`flex h-11 items-center justify-center text-ink-soft ${
                i === 0 ? '' : 'border-l border-rule'
              }`}
            >
              {node}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-rule px-3 py-2">
        <span className="micro text-ink-mute">13.2% rails</span>
        <span className="micro text-ink-mute">14 tokens · 17 icons</span>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ live demos */

function StackSpecimen() {
  const [active, setActive] = useState(STACK_LAYERS.length - 1)
  const [ref, seen] = useInView<HTMLDivElement>(0.25)

  return (
    <div ref={ref} className="border border-rule bg-[#f7f4ee]">
      <div className="flex items-center justify-between border-b border-rule px-3 py-2">
        <span className="micro text-ink-mute">Stack / live</span>
        <span className="micro flex items-center gap-2 text-ink-mute">
          <span className="live-dot size-[4px] bg-orange" aria-hidden="true" />
          05 layers
        </span>
      </div>

      <div className="mx-auto max-w-[320px] px-3 pt-2">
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

function AccordionDemo() {
  const [open, setOpen] = useState<number | null>(0)
  const items = [
    {
      q: 'What counts as a run?',
      a: 'A run starts when Signal accepts a request and ends when the trace is sealed. Retries inside the same run do not count twice.',
    },
    {
      q: 'Can we mix self-hosted and cloud?',
      a: 'Yes. Enterprise can keep the control plane in your VPC while a cloud project handles staging. Both share the API and trace schema.',
    },
    {
      q: 'How does overage work?',
      a: 'Team includes 1M runs. Beyond that, usage is metered per thousand runs, billed monthly, and every agent can carry its own budget cap.',
    },
  ]

  return (
    <div className="border-b border-rule">
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.q} className="border-t border-rule">
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`ds-faq-${i}`}
                className="group flex w-full items-start gap-4 py-[clamp(12px,1.4vw,18px)] text-left"
              >
                <span className="micro mt-[3px] w-5 shrink-0 text-ink-mute">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="flex-1 text-[clamp(13px,1vw,15px)] font-medium tracking-[-0.01em] text-ink transition-colors group-hover:text-orange-text">
                  {item.q}
                </span>
                <span
                  className={`mt-0.5 text-orange-text transition-transform duration-300 ${
                    isOpen ? 'rotate-45' : ''
                  }`}
                  aria-hidden="true"
                >
                  +
                </span>
              </button>
            </h3>
            <div
              id={`ds-faq-${i}`}
              aria-hidden={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-[520px] pr-8 pb-[clamp(14px,1.6vw,20px)] pl-9 text-[clamp(12px,0.9vw,13.5px)] leading-relaxed text-ink-soft">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ------------------------------------------------------------------ page */

export function DesignSystemPage() {
  return (
    <div className="ds-page">
      <PageHero
        eyebrow="Design system · v1.0"
        title={
          <>
            The system behind
            <br />
            every screen.
          </>
        }
        copy="The tokens, type, grid, icons and components that ship across Signal — documented with live examples, source paths and the rules that keep the sheet consistent."
        actions={
          <>
            <a href="#inventory" className="btn btn-dark">
              Browse components
              <ArrowUpRight />
            </a>
            <a href="#accessibility" className="btn btn-ghost">
              Read the rules
            </a>
          </>
        }
        visual={<HeroSpecimen />}
      />

      <PageSection>
        <div className="grid lg:grid-cols-[216px_minmax(0,1fr)]">
          <aside className="hidden border-r border-rule lg:block">
            <nav
              aria-label="Design system sections"
              className="sticky top-4 max-h-[calc(100vh-32px)] overflow-y-auto px-[clamp(14px,1.4vw,20px)] py-[clamp(24px,2.8vw,36px)]"
            >
              <span className="micro text-ink-mute">On this page</span>
              <div className="mt-4 space-y-5">
                {toc.map((group) => (
                  <div key={group.label}>
                    <span className="micro text-[8.5px] text-ink-mute">
                      {group.label}
                    </span>
                    <ul className="mt-1.5">
                      {group.links.map(([label, id]) => (
                        <li key={id}>
                          <a
                            href={`#${id}`}
                            className="block py-1 text-[12px] leading-snug text-ink-soft transition-colors hover:text-ink"
                          >
                            {label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <a
                href="/fonts/inter-tight-var.woff2"
                download
                className="micro mt-6 inline-flex items-center gap-1.5 border-t border-rule pt-4 text-ink-soft hover:text-ink"
              >
                Inter Tight .woff2
                <ArrowUpRight size={10} />
              </a>
            </nav>
          </aside>

          <div className="min-w-0">
            <div className="flex flex-wrap gap-2 border-b border-rule px-[clamp(14px,1.6vw,26px)] py-3 lg:hidden">
              {mobileToc.map(([label, id]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="micro shrink-0 border border-rule px-2.5 py-1.5 text-ink-soft"
                >
                  {label}
                </a>
              ))}
            </div>

            <DocBlock
              id="color"
              kicker="Foundations"
              title="Color"
              copy="Warm paper, black ink and one signal orange. Every colour is a token; components never carry raw hex values."
            >
              <div className="grid grid-cols-2 gap-px border border-rule bg-rule sm:grid-cols-3 xl:grid-cols-4">
                {colors.map((color) => (
                  <div key={color.token} className="bg-[#fbfaf7] p-3">
                    <span
                      className="block h-[54px] w-full border border-[#d5cec2]"
                      style={{ background: color.hex }}
                      aria-hidden="true"
                    />
                    <div className="mt-2.5 flex items-baseline justify-between gap-2">
                      <span className="text-[12px] font-medium text-ink">{color.name}</span>
                      <span className="micro text-[8px] text-ink-mute">{color.hex}</span>
                    </div>
                    <div className="micro mt-1 text-[8px] micro-normal text-ink-mute">
                      --color-{color.token}
                    </div>
                    <div className="mt-1 text-[10.5px] leading-snug text-ink-soft">
                      {color.use}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3 border border-rule bg-[#fbf7f0] p-3">
                <p className="text-[12px] leading-relaxed text-ink-soft">
                  <span className="font-medium text-ink">Contrast rule.</span> Use{' '}
                  <code className="font-mono text-[11px] text-ink">text-orange</code>{' '}
                  for marks, dots and large display type. For small text on paper use{' '}
                  <code className="font-mono text-[11px] text-ink">text-orange-text</code>{' '}
                  (#b83a00) so 9–12px labels clear 4.5:1.
                </p>
              </div>

              <Snippet
                title="Tokens / tailwind utilities"
                note="theme"
                code={`@theme {
  --color-paper: #f4f1eb;
  --color-ink: #0e0e0e;
  --color-ink-soft: #57534e;
  --color-rule: #e0dbd2;
  --color-orange: #ff4d00;
  --color-orange-text: #b83a00;
}

// generated utilities
<div className="border border-rule bg-paper text-ink-soft">
  <span className="bg-orange" />
</div>`}
              />
            </DocBlock>

            <DocBlock
              id="typography"
              kicker="Foundations"
              title="Typography"
              copy="Two families: Inter Tight for display and reading, JetBrains Mono for labels, data and code. Numerals are tabular wherever values change."
            >
              <div className="border border-rule bg-[#fbfaf7]">
                {typeRows.map((row, i) => (
                  <div
                    key={row.role}
                    className={`grid gap-3 px-[clamp(14px,1.6vw,22px)] py-[clamp(16px,2vw,24px)] sm:grid-cols-[minmax(0,1fr)_180px] sm:items-center ${
                      i === 0 ? '' : 'border-t border-rule'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="micro text-[8px] text-ink-mute">{row.role}</div>
                      <div className={`mt-2 ${row.className}`}>{row.sample}</div>
                    </div>
                    <div className="micro space-y-1 text-[8px] leading-relaxed micro-normal text-ink-mute sm:text-right">
                      <div>{row.family}</div>
                      <div>{row.size}</div>
                      <div>{row.tracking}</div>
                    </div>
                  </div>
                ))}
              </div>

              <Snippet
                title="Type recipes"
                note="css"
                code={`<h1 className="display text-[clamp(2.45rem,5vw,4.7rem)]">
  Five layers. One runtime.
</h1>

<p className="copy">Sandboxes, routing and policy in one plane.</p>

<span className="micro text-ink-mute">Stack / 05 layers</span>

<span className="stat-num font-mono">12,408,224</span>`}
              />
            </DocBlock>

            <DocBlock
              id="layout"
              kicker="Foundations"
              title="Layout & spacing"
              copy="Every section is a three-column row: hairline rail, content, hairline rail. Spacing follows a 4px base, and page blocks use fluid clamps so the sheet breathes without breakpoints."
            >
              <div className="border border-rule bg-[#fbfaf7] p-[clamp(12px,1.6vw,20px)]">
                <div className="grid h-[110px] grid-cols-[13.2%_minmax(0,1fr)_13.2%] border border-rule bg-paper">
                  <div className="flex items-start justify-center border-r border-rule bg-[#efeae2] pt-2">
                    <span className="micro text-[8px] text-ink-soft [writing-mode:vertical-rl]">
                      rail
                    </span>
                  </div>
                  <div className="flex items-center justify-center px-3">
                    <span className="micro micro-normal text-ink-mute">content / min-w-0</span>
                  </div>
                  <div className="flex items-start justify-center bg-[#efeae2] pt-2">
                    <span className="micro text-[8px] text-ink-soft [writing-mode:vertical-rl]">
                      rail
                    </span>
                  </div>
                </div>

                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  {[
                    ['≥ 900px', '13.2%'],
                    ['< 900px', '56px'],
                    ['< 560px', '26px'],
                  ].map(([query, value]) => (
                    <div
                      key={query}
                      className="flex items-baseline justify-between border border-rule bg-paper px-2.5 py-2"
                    >
                      <span className="micro text-[8px] text-ink-mute">{query}</span>
                      <span className="font-mono text-[12px] text-ink">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-3 border border-rule bg-[#fbfaf7] p-[clamp(14px,1.6vw,22px)]">
                <span className="micro text-ink-mute">Scale / 4px base</span>
                <div className="mt-3 space-y-2">
                  {spacing.map((n) => (
                    <div key={n} className="flex items-center gap-3">
                      <span className="micro w-8 shrink-0 text-[8px] text-ink-mute">
                        {n}
                      </span>
                      <span
                        className="h-2 bg-[#c9c1b4]"
                        style={{ width: `${Math.max(3, (n / 96) * 100)}%` }}
                        aria-hidden="true"
                      />
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-[11px] leading-relaxed text-ink-soft">
                  4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 px. Use fluid{' '}
                  <code className="font-mono text-[10px] text-ink">clamp()</code> for
                  section padding, fixed tokens for internal gaps.
                </p>
              </div>

              <Snippet
                title="Section shell"
                note="jsx"
                code={`<section className="row border-t border-rule">
  <div className="rail" aria-hidden="true" />
  <div className="col">
    <div className="px-[clamp(12px,1.05vw,14px)] py-[clamp(44px,5.6vw,84px)]">
      …
    </div>
  </div>
  <div className="rail" aria-hidden="true" />
</section>`}
              />
            </DocBlock>

            <DocBlock
              id="motion"
              kicker="Foundations"
              title="Motion"
              copy="Motion is calm and eased: short transitions for controls, a single staggered rise for content, and slow ambient loops for live elements. Reduced motion is respected globally."
            >
              <div className="grid gap-3 md:grid-cols-[1fr_220px]">
                <div className="border border-rule bg-[#fbfaf7]">
                  {motionRows.map(([name, duration, property], i) => (
                    <div
                      key={name}
                      className={`grid grid-cols-[minmax(0,1fr)_auto] gap-3 px-3 py-2.5 ${
                        i === 0 ? '' : 'border-t border-rule'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-[12px] font-medium text-ink">{name}</div>
                        <div className="micro mt-0.5 text-[8px] text-ink-mute">
                          {property}
                        </div>
                      </div>
                      <span className="micro self-center text-[8px] text-ink-mute">
                        {duration}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col justify-between border border-rule bg-[#0f0f0e] p-3">
                  <span className="micro text-[#b8b2a8]">Easing</span>
                  <svg
                    viewBox="0 0 200 90"
                    className="my-3 h-auto w-full"
                    fill="none"
                    aria-hidden="true"
                  >
                    <g stroke="#2b2b29" strokeWidth="0.7" strokeDasharray="2 5">
                      <path d="M10 10V80H190" />
                      <path d="M10 45H190" />
                      <path d="M55 10V80" />
                      <path d="M100 10V80" />
                      <path d="M145 10V80" />
                    </g>
                    <path
                      d="M10 78 C 55 18, 120 6, 190 4"
                      stroke="#ff4d00"
                      strokeWidth="1.4"
                    />
                    <circle cx="10" cy="78" r="2.2" fill="#ff4d00" />
                    <circle cx="190" cy="4" r="2.2" fill="#ff4d00" />
                  </svg>
                  <span className="micro text-[8px] leading-relaxed text-[#b8b2a8]">
                    cubic-bezier
                    <br />
                    (0.16, 1, 0.3, 1)
                  </span>
                </div>
              </div>

              <div className="mt-3 flex items-start gap-2.5 border border-rule bg-[#fbf7f0] p-3">
                <CheckIcon size={11} className="mt-[3px] shrink-0 text-orange-text" />
                <p className="text-[11.5px] leading-relaxed text-ink-soft">
                  Wrap ambient loops with <code className="font-mono text-[10px]">useReducedMotion()</code>{' '}
                  when they carry meaning. CSS reveals, pulses and floats are already
                  neutralised by the global reduced-motion rule.
                </p>
              </div>
            </DocBlock>

            <DocBlock
              id="icons"
              kicker="Assets"
              title="Icons & marks"
              copy="Seventeen line icons and brand marks. Every icon inherits currentColor, sets aria-hidden, and accepts size and className props."
            >
              <div className="grid grid-cols-2 border-t border-l border-rule bg-[#fbfaf7] sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
                {iconAssets.map((icon) => (
                  <div
                    key={icon.name}
                    className="flex min-h-[78px] flex-col justify-between gap-2 border-r border-b border-rule p-2.5"
                  >
                    <span className="flex h-6 items-center text-ink">{icon.node}</span>
                    <span className="font-mono text-[8.5px] leading-tight tracking-normal text-ink-mute normal-case">
                      {icon.name}
                    </span>
                  </div>
                ))}
              </div>

              <Snippet
                title="Icon usage"
                note="jsx"
                code={`import { ArrowUpRight, Asterisk } from '../components/Icons'

<Asterisk size={19} className="text-ink" />
<ArrowUpRight size={12} className="text-ink-mute" />`}
              />
            </DocBlock>

            <DocBlock
              id="illustrations"
              kicker="Assets"
              title="Illustrations"
              copy="A library of fine-line technical diagrams. All are pure SVG, aria-hidden, and scale to their container. Compose several into a ClarityBoard for dashboard-style panels."
            >
              <div className="grid gap-3 sm:grid-cols-2">
                {illustrations.map((item) => (
                  <figure key={item.name} className="border border-rule bg-[#fbfaf7] p-2.5">
                    <figcaption className="micro mb-2 flex items-center justify-between gap-1 text-ink-mute">
                      <span className="normal-case tracking-normal">{item.name}</span>
                      <span className="hidden text-[8px] sm:inline">{item.use}</span>
                    </figcaption>
                    <div className="aspect-[4/3] border border-rule bg-[#f8f5ef]">
                      {item.node}
                    </div>
                  </figure>
                ))}

                <figure className="border border-rule bg-[#fbfaf7] p-2.5 sm:col-span-2">
                  <figcaption className="micro mb-2 flex items-center justify-between gap-1 text-ink-mute">
                    <span className="normal-case tracking-normal">ClarityBoard</span>
                    <span className="text-[8px]">Compose four diagrams + header</span>
                  </figcaption>
                  <ClarityBoard
                    art={[
                      <CostBars key="cost" />,
                      <ComplianceGauge key="compliance" />,
                      <PerformanceTrace key="performance" />,
                      <CapacityBars key="capacity" />,
                    ]}
                  />
                </figure>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-3">
                <SpendPill />
                <span className="micro text-ink-mute">SpendPill / inline assertion</span>
              </div>
            </DocBlock>

            <DocBlock
              id="fonts"
              kicker="Assets"
              title="Fonts"
              copy="Self-hosted variable fonts, loaded with font-display: swap. No external requests, no layout shift from a third-party CDN."
            >
              <div className="border-b border-rule">
                {[
                  {
                    name: 'Inter Tight',
                    role: 'Display, headlines, body',
                    weights: '100 – 900',
                    file: 'inter-tight-var.woff2',
                    href: '/fonts/inter-tight-var.woff2',
                  },
                  {
                    name: 'JetBrains Mono',
                    role: 'Micro labels, data, code',
                    weights: '100 – 800',
                    file: 'jetbrains-mono-var.woff2',
                    href: '/fonts/jetbrains-mono-var.woff2',
                  },
                ].map((font) => (
                  <div
                    key={font.name}
                    className="grid gap-2 border-t border-rule py-4 sm:grid-cols-[minmax(0,1fr)_150px_auto] sm:items-center"
                  >
                    <div>
                      <div className="text-[14px] font-medium text-ink">{font.name}</div>
                      <div className="micro mt-1 text-[8px] text-ink-mute">{font.role}</div>
                    </div>
                    <div className="micro text-[8px] text-ink-mute">
                      Variable {font.weights}
                      <br />
                      woff2 · self-hosted
                    </div>
                    <a
                      href={font.href}
                      download
                      className="group inline-flex items-center gap-1.5 text-[12px] font-medium text-ink underline decoration-[#c8c1b5] underline-offset-4 hover:text-orange-text hover:decoration-orange-text"
                    >
                      Download
                      <ArrowUpRight
                        size={11}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  </div>
                ))}
              </div>
            </DocBlock>

            <DocBlock
              id="inventory"
              kicker="Components"
              title="Inventory"
              copy="Everything exported by the system, where it lives, and what it is for. Components are composed rather than configured — pass content and children."
            >
              <div className="overflow-x-auto border border-rule bg-[#fbfaf7]">
                <table className="w-full min-w-[640px] border-collapse text-left">
                  <caption className="sr-only">Component inventory</caption>
                  <thead>
                    <tr className="border-b border-rule">
                      <th className="micro py-2.5 pr-4 pl-3 font-medium text-ink-mute">
                        Component
                      </th>
                      <th className="micro py-2.5 pr-4 font-medium text-ink-mute">Source</th>
                      <th className="micro py-2.5 pr-3 font-medium text-ink-mute">Use</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inventory.map(([name, source, use]) => (
                      <tr key={name} className="border-b border-rule last:border-0">
                        <th className="py-2.5 pr-4 pl-3 font-mono text-[11px] font-medium text-ink">
                          {name}
                        </th>
                        <td className="py-2.5 pr-4 font-mono text-[10px] text-ink-mute">
                          {source}
                        </td>
                        <td className="py-2.5 pr-3 text-[11.5px] leading-snug text-ink-soft">
                          {use}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </DocBlock>

            <DocBlock
              id="buttons"
              kicker="Components"
              title="Buttons & links"
              copy="Four button surfaces plus a quiet text link. Primary actions are black on paper; on dark sections they invert to light. Hover always lands on signal orange."
            >
              <Demo label="Button surfaces" note="hover to test">
                <div className="flex flex-wrap items-center gap-3">
                  <button type="button" className="btn btn-dark">
                    Start free
                    <ArrowUpRight />
                  </button>
                  <button type="button" className="btn btn-ghost">
                    Read the docs
                  </button>
                  <button
                    type="button"
                    className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-ink underline decoration-[#c8c1b5] underline-offset-4 hover:text-orange-text hover:decoration-orange-text"
                  >
                    Runtime reference
                    <ArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3 border border-[#2b2b29] bg-[#0b0b0b] p-4">
                  <button type="button" className="btn btn-light">
                    Start free
                    <ArrowUpRight />
                  </button>
                  <button
                    type="button"
                    className="btn border border-[#3a3733] text-[#f6f3ed] transition-colors hover:border-[#f6f3ed]"
                  >
                    Talk to an engineer
                  </button>
                </div>
              </Demo>

              <Snippet
                title="Actions"
                note="jsx"
                code={`<a href="/pricing" className="btn btn-dark">
  Start free
  <ArrowUpRight />
</a>

<a href="/docs" className="btn btn-ghost">
  Read the docs
</a>`}
              />
            </DocBlock>

            <DocBlock
              id="labels"
              kicker="Components"
              title="Labels & links"
              copy="Micro type carries the technical voice: uppercase mono at 9–11px, generous tracking, always paired with a small orange mark for section eyebrows."
            >
              <Demo label="Label patterns" note="micro · 9–11px">
                <div className="space-y-5">
                  <div>
                    <span className="inline-flex items-center gap-2">
                      <span className="size-[4px] bg-orange" aria-hidden="true" />
                      <span className="micro text-ink-soft">The stack</span>
                    </span>
                    <p className="mt-1.5 text-[10.5px] text-ink-mute">Eyebrow / section opener</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-rule pt-4">
                    <span className="micro text-ink-mute">Stack / 05 layers</span>
                    <span className="micro bg-[#0b0b0b] px-2 py-1 text-[#b8b2a8]">On dark · #b8b2a8</span>
                    <span className="micro inline-flex items-center gap-2 text-ink-mute">
                      <span className="live-dot size-[4px] bg-orange" aria-hidden="true" />
                      All systems operational
                    </span>
                  </div>

                  <div className="flex items-center gap-4 border-t border-rule pt-4">
                    <DotMark className="text-[#6f6a64]" />
                    <span className="text-[11.5px] text-ink-soft">DotMark / card corner motif</span>
                  </div>

                  <div className="border-t border-rule pt-4">
                    <a
                      href="/runtime"
                      className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-ink underline decoration-[#c8c1b5] underline-offset-4 hover:text-orange-text hover:decoration-orange-text"
                    >
                      Runtime reference
                      <ArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </div>
              </Demo>

              <Snippet
                title="Eyebrow + metadata"
                note="jsx"
                code={`<span className="inline-flex items-center gap-2">
  <span className="size-[4px] bg-orange" />
  <span className="micro text-ink-soft">The stack</span>
</span>

<span className="micro text-ink-mute">Stack / 05 layers</span>

<span className="micro text-orange-text">Small accent label</span>`}
              />
            </DocBlock>

            <DocBlock
              id="cards"
              kicker="Components"
              title="Cards & figures"
              copy="Cards hold a label, a short argument and a technical illustration. FigureFrame wraps a diagram with a caption, figure number and corner registration marks."
            >
              <div className="grid gap-3 lg:grid-cols-2">
                <div>
                  <Demo label="FeatureCard" note="with diagram">
                    <div className="mx-auto max-w-[330px]">
                      <FeatureCard
                        title="Isolation"
                        copy="Every run gets a fresh microVM with its own filesystem, network rules and CPU ceiling."
                        art={<IsolationGrid />}
                      />
                    </div>
                  </Demo>
                </div>

                <div>
                  <Demo label="FigureFrame" note="captioned figure">
                    <FigureFrame caption="Token spend / per agent" note="Fig. 07">
                      <div className="aspect-[4/3]">
                        <CostBars />
                      </div>
                    </FigureFrame>
                  </Demo>
                </div>
              </div>

              <Snippet
                title="Card + figure"
                note="jsx"
                code={`<FeatureCard
  title="Isolation"
  copy="Every run gets a fresh microVM."
  art={<IsolationGrid />}
/>

<FigureFrame caption="Token spend / per agent" note="Fig. 07">
  <div className="aspect-[4/3]">
    <CostBars />
  </div>
</FigureFrame>`}
              />
            </DocBlock>

            <DocBlock
              id="data"
              kicker="Components"
              title="Data display"
              copy="Ledger rows and stat blocks are the two data primitives. Values are mono and tabular; labels stay small and quiet so the numbers carry the hierarchy."
            >
              <div className="grid gap-3 lg:grid-cols-[1.25fr_0.75fr]">
                <Demo label="Trace ledger" note="time · event · status">
                  <div>
                    {[
                      ['00.000', 'request accepted · support-triage@v12', 'OK'],
                      ['00.024', 'router → large model · budget check', 'OK'],
                      ['00.311', 'tool.zendesk() · ticket #4821', 'OK'],
                      ['01.804', 'model response streamed · 1,204 tokens', 'OK'],
                    ].map(([time, event, status], i) => (
                      <div
                        key={time}
                        className={`grid grid-cols-[48px_minmax(0,1fr)_28px] items-center gap-3 py-2.5 ${
                          i === 0 ? '' : 'border-t border-rule/70'
                        }`}
                      >
                        <span className="micro tabular-nums text-ink-mute">{time}</span>
                        <span className="truncate text-[11.5px] leading-snug text-ink-soft">
                          {event}
                        </span>
                        <span className="micro text-orange-text">{status}</span>
                      </div>
                    ))}
                  </div>
                </Demo>

                <Demo label="Stat block" note="tabular numerals">
                  <div className="space-y-4">
                    {[
                      ['Cold start', '40 ms'],
                      ['Uptime', '99.99%'],
                      ['Regions', '12'],
                    ].map(([label, value], i) => (
                      <div
                        key={label}
                        className={`flex items-baseline justify-between ${
                          i === 0 ? '' : 'border-t border-rule pt-4'
                        }`}
                      >
                        <span className="micro text-ink-mute">{label}</span>
                        <span className="stat-num font-mono text-[clamp(1.3rem,1.9vw,1.7rem)] text-ink">
                          {value}
                        </span>
                      </div>
                    ))}
                  </div>
                </Demo>
              </div>
            </DocBlock>

            <DocBlock
              id="accordion"
              kicker="Components"
              title="Accordion"
              copy="Native buttons with aria-expanded and aria-controls, a grid-rows transition and a plus that rotates to close. One row, one answer — no nested panels."
            >
              <div className="border border-rule bg-[#fbfaf7] px-[clamp(14px,1.6vw,22px)]">
                <AccordionDemo />
              </div>

              <Snippet
                title="Disclosure"
                note="jsx"
                code={`<button
  type="button"
  aria-expanded={open === i}
  aria-controls={\`faq-\${i}\`}
  onClick={() => setOpen(open === i ? null : i)}
>
  {question}
</button>

<div
  id={\`faq-\${i}\`}
  className={open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}
>
  <div className="overflow-hidden">{answer}</div>
</div>`}
              />
            </DocBlock>

            <DocBlock
              id="stack"
              kicker="Components"
              title="Stack scene"
              copy="Five extruded isometric plates in a fixed perspective. Hover, focus or click a layer to lift and highlight its plate. Selection is exposed with aria-pressed on the layer buttons."
            >
              <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_260px]">
                <StackSpecimen />

                <div className="border border-rule bg-[#fbfaf7] p-3">
                  <span className="micro text-ink-mute">Layer data</span>
                  <ul className="mt-2">
                    {[...STACK_LAYERS].reverse().map((layer, i) => (
                      <li
                        key={layer.id}
                        className={`flex items-baseline justify-between gap-3 py-2 ${
                          i === 0 ? '' : 'border-t border-rule'
                        }`}
                      >
                        <span className="micro text-[8px] text-orange-text">
                          {String(STACK_LAYERS.length - i).padStart(2, '0')}
                        </span>
                        <span className="flex-1 text-[12px] font-medium text-ink">
                          {layer.name}
                        </span>
                        <span className="micro text-[8px] text-ink-mute">{layer.tag}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 border-t border-rule pt-3 text-[10.5px] leading-relaxed text-ink-soft">
                    Bottom-to-top order. The control list renders top-to-bottom.
                  </p>
                </div>
              </div>

              <Snippet
                title="Interactive stack"
                note="jsx"
                code={`const [active, setActive] = useState(4)
const [ref, seen] = useInView<HTMLDivElement>(0.25)

<div ref={ref}>
  <StackScene active={active} seen={seen} />
</div>

{STACK_LAYERS.map((layer, i) => (
  <button
    key={layer.id}
    aria-pressed={active === i}
    onMouseEnter={() => setActive(i)}
    onFocus={() => setActive(i)}
    onClick={() => setActive(i)}
  >
    {layer.name}
  </button>
))}`}
              />
            </DocBlock>

            <DocBlock
              id="patterns"
              kicker="Patterns"
              title="Page patterns"
              copy="Subpages are assembled from four blocks: a hero, railed sections, an optional dark run panel, and a closing CTA. The landing page adds its own narrative sections on top of the same shell."
            >
              <div className="grid gap-3 lg:grid-cols-3">
                {[
                  ['PageHero', 'Eyebrow, display title, copy, actions and an optional visual.'],
                  ['PageSection', 'Railed light or dark section with fluid padding.'],
                  ['PageCta', 'Dark closing block with primary and secondary action.'],
                ].map(([name, copy]) => (
                  <div key={name} className="border border-rule bg-[#fbfaf7] p-4">
                    <span className="micro text-ink">{name}</span>
                    <p className="mt-2 text-[11.5px] leading-relaxed text-ink-soft">{copy}</p>
                  </div>
                ))}
              </div>

              <div className="mt-3 border border-rule bg-[#0b0b0b] p-[clamp(16px,2vw,26px)]">
                <span className="inline-flex items-center gap-2">
                  <span className="size-[4px] bg-orange" aria-hidden="true" />
                  <span className="micro text-[#b2ada4]">Get started</span>
                </span>
                <div className="mt-3 display max-w-[14em] text-[clamp(1.5rem,2.4vw,2.1rem)] text-[#f6f3ed]">
                  Put the runtime under your agents.
                </div>
                <p className="copy copy-dark mt-2 max-w-[360px] text-[clamp(12px,0.95vw,13.5px)]">
                  Route one agent through Signal and keep the rest of your stack as it is.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button type="button" className="btn btn-light">
                    Start free
                    <ArrowUpRight />
                  </button>
                  <button
                    type="button"
                    className="btn border border-[#3a3733] text-[#f6f3ed] transition-colors hover:border-[#f6f3ed]"
                  >
                    Read the docs
                  </button>
                </div>
              </div>

              <Snippet
                title="Compose a subpage"
                note="jsx"
                code={`<PageHero
  eyebrow="The stack"
  title={<>Five layers.<br />One runtime.</>}
  copy="Sandboxes, routing and policy live in one plane."
  actions={<a href="/docs" className="btn btn-dark">Read the docs</a>}
  visual={<RuntimeStack />}
/>

<PageSection>
  <div className="px-[clamp(12px,1.05vw,14px)] py-[clamp(44px,5.6vw,84px)]">
    …
  </div>
</PageSection>

<PageCta title="Put the runtime under your agents." copy="…" />`}
              />
            </DocBlock>

            <DocBlock
              id="imports"
              kicker="Usage"
              title="Imports"
              copy="Styles live in one entry file. Primitives, diagrams and icons are plain named exports — no provider, no theme wrapper, no runtime dependency."
            >
              <Snippet
                title="Entry + page composition"
                note="tsx"
                code={`// src/main.tsx
import './index.css'

// src/pages/Example.tsx
import { PageHero, PageSection, PageCta } from '../components/Page'
import { FeatureCard, FigureFrame } from '../components/Page'
import { IsolationGrid } from '../components/Diagrams'
import { ArrowUpRight, Asterisk } from '../components/Icons'
import { STACK_LAYERS } from '../lib/stack'
import { useInView, useReveal } from '../lib/hooks'`}
              />

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {[
                  ['No provider', 'Tokens are CSS custom properties; components read them directly.'],
                  ['No CSS-in-JS', 'One stylesheet, Tailwind v4 utilities and a small set of primitives.'],
                  ['No icon package', 'SVG components inherit currentColor and aria-hidden.'],
                  ['No router package', 'A 60-line history router maps paths to page components.'],
                ].map(([title, copy]) => (
                  <div key={title} className="border border-rule bg-[#fbfaf7] p-3">
                    <span className="micro text-ink">{title}</span>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-ink-soft">{copy}</p>
                  </div>
                ))}
              </div>
            </DocBlock>

            <DocBlock
              id="tokens"
              kicker="Usage"
              title="Tokens & theme"
              copy="Tailwind v4 turns every @theme token into a utility. Prefer utilities in markup and custom properties when a value must travel into SVG or inline styles."
            >
              <Snippet
                title="Theme block"
                note="css"
                code={`@theme {
  --color-orange: #ff4d00;
  --color-orange-deep: #e84500;
  --color-orange-ink: #ee4700;
  --color-orange-text: #b83a00;
  --color-paper: #f4f1eb;
  --color-paper-2: #efeae2;
  --color-ink: #0e0e0e;
  --color-ink-soft: #57534e;
  --color-ink-mute: #6f6a64;
  --color-rule: #e0dbd2;
  --color-dark: #0b0b0b;
  --color-dark-2: #151515;
  --color-dark-line: #262626;
  --color-dark-mute: #8c8880;

  --font-sans: "Inter Tight", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
}`}
              />

              <div className="mt-4 overflow-x-auto border border-rule bg-[#fbfaf7]">
                <table className="w-full min-w-[560px] border-collapse text-left">
                  <caption className="sr-only">Token to utility mapping</caption>
                  <thead>
                    <tr className="border-b border-rule">
                      <th className="micro py-2.5 pr-4 pl-3 font-medium text-ink-mute">
                        Token
                      </th>
                      <th className="micro py-2.5 pr-4 font-medium text-ink-mute">
                        Utilities
                      </th>
                      <th className="micro py-2.5 pr-3 font-medium text-ink-mute">
                        Rule
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['--color-ink', 'text-ink · bg-ink', 'Primary text, dark buttons'],
                      ['--color-ink-soft', 'text-ink-soft', 'Body copy on paper'],
                      ['--color-ink-mute', 'text-ink-mute', 'Metadata, captions'],
                      ['--color-orange', 'bg-orange · text-orange', 'Marks and large display only'],
                      ['--color-orange-text', 'text-orange-text', 'Small accent text, 4.5:1'],
                      ['--color-rule', 'border-rule', 'All hairlines and dividers'],
                    ].map(([token, utilities, rule]) => (
                      <tr key={token} className="border-b border-rule last:border-0">
                        <td className="py-2.5 pr-4 pl-3 font-mono text-[10.5px] text-ink">
                          {token}
                        </td>
                        <td className="py-2.5 pr-4 font-mono text-[10.5px] text-ink-soft">
                          {utilities}
                        </td>
                        <td className="py-2.5 pr-3 text-[11px] leading-snug text-ink-soft">
                          {rule}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </DocBlock>

            <DocBlock
              id="accessibility"
              kicker="Usage"
              title="Accessibility"
              copy="The sheet is decorative; the semantics are not. These rules are enforced in every component that ships."
            >
              <div className="border-b border-rule">
                {[
                  'Small orange text uses text-orange-text (#b83a00); bright orange is reserved for marks, dots and large display type.',
                  'Every icon is aria-hidden and every icon-only control carries an aria-label.',
                  'Layer selectors are buttons with aria-pressed; exactly one is active at a time.',
                  'Disclosures use native buttons with aria-expanded and aria-controls, and keep their answer in the DOM.',
                  'Focus is visible globally: a 2px orange ring with a 3px offset.',
                  'prefers-reduced-motion disables reveals, pulses, floats and smooth scrolling.',
                  'Decorative diagrams are aria-hidden; data tables keep caption and header cells.',
                  'Targets stay at least 40px tall on touch layouts; the mobile menu is keyboard and Escape aware.',
                ].map((rule) => (
                  <div key={rule} className="flex items-start gap-2.5 border-t border-rule py-3">
                    <CheckIcon size={11} className="mt-[4px] shrink-0 text-orange-text" />
                    <p className="text-[12px] leading-relaxed text-ink-soft">{rule}</p>
                  </div>
                ))}
              </div>

              <div className="mt-3 border border-rule bg-[#fbf7f0] p-3">
                <p className="text-[11.5px] leading-relaxed text-ink-soft">
                  Before shipping, run <code className="font-mono text-[10px] text-ink">npx tsc -b</code>,{' '}
                  <code className="font-mono text-[10px] text-ink">npm run lint</code>,{' '}
                  <code className="font-mono text-[10px] text-ink">npm run build</code> and
                  Lighthouse. Accessibility, best practices and SEO should stay at 100.
                </p>
              </div>
            </DocBlock>

            <DocBlock
              id="extending"
              kicker="Usage"
              title="Extending the system"
              copy="Adding a page should not require new chrome. Register a route, compose the existing blocks, and only add a component when the pattern repeats."
            >
              <ol className="border-b border-rule">
                {[
                  'Create the page in src/pages with PageHero and PageSection. Keep the sections light/dark rhythm.',
                  'Register the route and title in src/App.tsx. Unknown paths fall through to the 404 sheet.',
                  'Reuse tokens and primitives before adding CSS. New spacing values should come from the 4px scale.',
                  'Add new icons or diagrams as aria-hidden SVG components with currentColor where possible.',
                  'Check 390, 768, 900, 1024 and 1440 widths, then run the type, lint, build and Lighthouse commands.',
                ].map((step, i) => (
                  <li
                    key={step}
                    className={`flex items-start gap-3 py-3 ${
                      i === 0 ? '' : 'border-t border-rule'
                    }`}
                  >
                    <span className="micro mt-[3px] w-5 shrink-0 text-orange-text">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[12px] leading-relaxed text-ink-soft">{step}</span>
                  </li>
                ))}
              </ol>

              <Snippet
                title="Route registration"
                note="tsx"
                code={`const routes: Record<string, { page: ComponentType; title: string }> = {
  '/': { page: Home, title: 'One control plane for every agent you run' },
  '/docs': { page: DocsPage, title: 'Docs' },
  '/design-system': { page: DesignSystemPage, title: 'Design system' },
}`}
              />
            </DocBlock>
          </div>
        </div>
      </PageSection>
    </div>
  )
}
