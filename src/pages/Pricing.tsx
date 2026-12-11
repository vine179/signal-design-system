import { useState } from 'react'
import type { CSSProperties } from 'react'
import { ArrowUpRight, CheckIcon } from '../components/Icons'
import { SpendCurve, SpendPill } from '../components/Diagrams'
import {
  FigureFrame,
  PageCta,
  PageHero,
  PageSection,
  SectionIntro,
} from '../components/Page'

const plans = [
  {
    name: 'Developer',
    price: '$0',
    cadence: 'forever',
    copy: 'For prototypes and solo agents.',
    cta: 'Start free',
    href: '/docs',
    features: ['1 agent', '10k runs / month', '7-day trace retention', 'Community support'],
    highlight: false,
    badge: '',
  },
  {
    name: 'Team',
    price: '$99',
    cadence: '/ month + usage',
    copy: 'For teams shipping agents to production.',
    cta: 'Start free',
    href: '/docs',
    features: [
      'Unlimited agents',
      '1M runs included',
      '30-day trace retention',
      'Budgets, SSO and audit log',
      'Shared Slack support',
    ],
    highlight: true,
    badge: 'Most teams',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    cadence: 'annual contract',
    copy: 'For regulated and high-volume deployments.',
    cta: 'Talk to sales',
    href: 'mailto:hello@signal.dev',
    features: [
      'Self-hosted VPC',
      'SAML / SCIM provisioning',
      'Unlimited retention',
      '99.99% uptime SLA',
      'Dedicated support',
    ],
    highlight: false,
    badge: '',
  },
]

const comparison = [
  ['Agents', '1', 'Unlimited', 'Unlimited'],
  ['Runs included', '10k / month', '1M / month', 'Custom'],
  ['Trace retention', '7 days', '30 days', 'Unlimited'],
  ['Budgets & limits', 'Basic', 'Advanced', 'Custom'],
  ['SSO / SAML', '—', 'Included', 'Included'],
  ['Self-hosted VPC', '—', '—', 'Included'],
  ['Support', 'Community', 'Shared Slack', 'Dedicated'],
  ['Uptime SLA', '—', '99.9%', '99.99%'],
]

const faqs = [
  {
    q: 'What counts as a run?',
    a: 'A run starts when Signal accepts a request and ends when the trace is sealed. Retries inside the same run do not count twice, and failed runs are free.',
  },
  {
    q: 'Can we mix self-hosted and cloud?',
    a: 'Yes. Enterprise can run the control plane in your VPC while keeping a cloud project for staging. Both share the same API and trace schema.',
  },
  {
    q: 'How does overage work?',
    a: 'Team includes 1M runs. Beyond that, usage is metered at $0.40 per 1,000 runs, billed monthly. Budgets can cap spend per agent or per team.',
  },
  {
    q: 'Do you offer annual pricing?',
    a: 'Enterprise is annual by default. Team can be billed annually with two months free. Developer stays free while you prototype.',
  },
]

function PricingFaq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="reveal border-b border-rule">
      {faqs.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.q} className="border-t border-rule">
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`pricing-faq-${i}`}
                className="group flex w-full items-start gap-4 py-[clamp(14px,1.6vw,20px)] text-left"
              >
                <span className="micro mt-[3px] w-5 shrink-0 text-ink-mute">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="flex-1 text-[clamp(13.5px,1.08vw,16px)] font-medium tracking-[-0.01em] text-ink transition-colors group-hover:text-orange">
                  {item.q}
                </span>
                <span
                  className={`mt-0.5 text-orange transition-transform duration-300 ${
                    isOpen ? 'rotate-45' : ''
                  }`}
                  aria-hidden="true"
                >
                  +
                </span>
              </button>
            </h3>
            <div
              id={`pricing-faq-${i}`}
              aria-hidden={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-[560px] pr-8 pb-[clamp(16px,1.8vw,22px)] pl-9 text-[clamp(12.5px,0.95vw,14.5px)] leading-relaxed text-ink-soft">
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

export function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Usage, not seats"
        title={
          <>
            Pay for runs.
            <br />
            Not seats.
          </>
        }
        copy="Start free on Developer. Add Team when you need shared budgets and audit history. Run Enterprise in your own VPC when regulation says so."
        actions={
          <>
            <a href="#plans" className="btn btn-dark">
              See plans
              <ArrowUpRight />
            </a>
            <a href="mailto:hello@signal.dev" className="btn btn-ghost">
              Talk to sales
            </a>
          </>
        }
        visual={
          <FigureFrame caption="Spend / Signal vs. glue" note="Fig. 03">
            <SpendCurve />
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-rule pt-3">
              <SpendPill />
              <span className="micro text-ink-mute">Per 100k runs</span>
            </div>
          </FigureFrame>
        }
      />

      <PageSection className="scroll-mt-20">
        <div id="plans" className="px-[clamp(12px,1.05vw,14px)] py-[clamp(44px,5.6vw,84px)]">
          <SectionIntro
            eyebrow="Plans"
            title="Start small. Keep the same runtime."
            copy="Every plan includes routing, budgets, traces and the same SDK. Move up when your team or your compliance needs change."
          />

          <div className="mt-[clamp(26px,3.6vw,48px)] grid gap-3 lg:grid-cols-3">
            {plans.map((plan, i) => (
              <article
                key={plan.name}
                className={`reveal relative flex flex-col border p-[clamp(18px,1.8vw,26px)] ${
                  plan.highlight ? 'border-[#d8cec0] bg-[#fbf7f0]' : 'border-rule bg-[#fbfaf7]'
                }`}
                style={{ '--d': `${i * 80}ms` } as CSSProperties}
              >
                {plan.highlight && (
                  <span className="absolute -top-px left-0 right-0 h-[2px] bg-orange" />
                )}

                <div className="flex items-center justify-between gap-3">
                  <span className="micro text-ink-soft">{plan.name}</span>
                  {plan.badge && (
                    <span className="micro border border-orange/30 px-2 py-1 text-orange">
                      {plan.badge}
                    </span>
                  )}
                </div>

                <div className="mt-[clamp(18px,2.4vw,30px)] flex items-baseline gap-2">
                  <span className="stat-num font-mono text-[clamp(2.4rem,3.6vw,3.2rem)] leading-none text-ink">
                    {plan.price}
                  </span>
                  <span className="micro text-ink-mute">{plan.cadence}</span>
                </div>

                <p className="mt-3 text-[clamp(12.5px,0.92vw,14px)] text-ink-soft">{plan.copy}</p>

                <a
                  href={plan.href}
                  className={`btn mt-[clamp(20px,2.4vw,28px)] justify-center ${
                    plan.highlight ? 'btn-dark' : 'btn-ghost'
                  }`}
                >
                  {plan.cta}
                  <ArrowUpRight />
                </a>

                <ul className="mt-[clamp(20px,2.6vw,30px)] border-t border-rule">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 border-b border-rule py-2.5 text-[clamp(11.5px,0.86vw,13px)] text-ink-soft"
                    >
                      <CheckIcon size={11} className="mt-[4px] shrink-0 text-orange" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </PageSection>

      <PageSection>
        <div className="px-[clamp(12px,1.05vw,14px)] py-[clamp(44px,5.6vw,84px)]">
          <SectionIntro eyebrow="Compare" title="What is in each plan." />
          <div className="mt-[clamp(20px,3vw,38px)] sm:hidden">
            <div className="flex items-center justify-between border-y border-rule py-2.5">
              <span className="micro text-ink-mute">Feature</span>
              <span className="micro text-ink-mute">Developer / Team / Enterprise</span>
            </div>
            {comparison.map((row) => (
              <div key={row[0]} className="border-b border-rule py-3">
                <div className="text-[12.5px] text-ink-soft">{row[0]}</div>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {['Developer', 'Team', 'Enterprise'].map((plan, i) => (
                    <div key={plan} className="min-w-0">
                      <div
                        className={`micro text-[8px] ${
                          plan === 'Team' ? 'text-orange-text' : 'text-ink-mute'
                        }`}
                      >
                        {plan}
                      </div>
                      <div className="mt-1 text-[11px] leading-snug text-ink">{row[i + 1]}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-[clamp(24px,3vw,38px)] hidden overflow-x-auto sm:block">
            <table className="w-full min-w-[620px] border-collapse text-left">
              <caption className="sr-only">Plan comparison</caption>
              <thead>
                <tr className="border-y border-rule">
                  <th className="micro py-3 pr-4 font-medium text-ink-mute">Feature</th>
                  <th className="micro py-3 pr-4 font-medium text-ink">Developer</th>
                  <th className="micro py-3 pr-4 font-medium text-orange">Team</th>
                  <th className="micro py-3 font-medium text-ink">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row[0]} className="border-b border-rule">
                    <th className="py-3 pr-4 text-[13px] font-normal text-ink-soft">{row[0]}</th>
                    {row.slice(1).map((cell, i) => (
                      <td
                        key={`${row[0]}-${i}`}
                        className="micro py-3 pr-4 text-ink-soft last:pr-0"
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </PageSection>

      <PageSection>
        <div className="grid gap-[clamp(24px,3.6vw,48px)] px-[clamp(12px,1.05vw,14px)] py-[clamp(44px,5.6vw,84px)] lg:grid-cols-[0.62fr_1.38fr]">
          <SectionIntro
            eyebrow="Billing FAQ"
            title="The fine print, plainly."
            copy="Anything else, ask us. A human answers within one business day."
          />
          <PricingFaq />
        </div>
      </PageSection>

      <PageCta
        title={
          <>
            Try it before
            <br />
            you talk to us.
          </>
        }
        copy="The Developer plan is free while you prototype. No credit card, no sales call, no time limit."
        secondary={{ label: 'Talk to sales', href: 'mailto:hello@signal.dev' }}
      />
    </>
  )
}
