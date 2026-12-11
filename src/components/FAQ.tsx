import { useState } from 'react'

const items = [
  {
    q: 'What exactly is Signal?',
    a: 'Signal is the control plane for production AI agents: routing, budgets, traces and deploys in one place, with no glue code to maintain.',
  },
  {
    q: 'Do I have to change my agent code?',
    a: 'No. Wrap your existing agent with the SDK or call the HTTP API from any runtime. Most teams route their first agent in under ten minutes.',
  },
  {
    q: 'How does routing decide where a run goes?',
    a: 'Each run follows the model, fallback and budget rules you define. Retries and failover happen automatically, and every hop is recorded in the trace.',
  },
  {
    q: 'Can I self-host?',
    a: 'Yes. Signal Cloud runs in our infrastructure, while Signal Enterprise deploys into your own VPC with the same API, audit log and traces.',
  },
  {
    q: 'Is there a free trial?',
    a: 'Yes — the Developer plan is free while you prototype, with usage-based pricing when you ship. No credit card required.',
  },
  {
    q: 'Where does my data live?',
    a: 'Data is stored in the region you choose, encrypted at rest, and never used to train models. Self-hosted deployments keep everything inside your cloud.',
  },
]

function PlusIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="15"
      height="15"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden="true"
      className={`mt-1 shrink-0 transition-transform duration-300 ${
        open ? 'rotate-45 text-orange' : ''
      }`}
    >
      <path d="M8 2.8v10.4M2.8 8h10.4" />
    </svg>
  )
}

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className="row border-t border-rule">
      <div className="rail" aria-hidden="true" />

      <div className="col">
        <div className="grid gap-[clamp(28px,4vw,56px)] px-[clamp(12px,1.05vw,14px)] py-[clamp(44px,5.6vw,84px)] lg:grid-cols-[0.68fr_1.32fr]">
          <div className="reveal">
            <span className="inline-flex items-center gap-2">
              <span className="size-[4px] bg-orange" aria-hidden="true" />
              <span className="micro text-ink-soft">FAQ</span>
            </span>

            <h2 className="display mt-[clamp(14px,1.6vw,20px)] max-w-[9em] text-[clamp(2rem,3.55vw,3.35rem)] text-ink">
              Questions, answered.
            </h2>

            <p className="copy mt-5 max-w-[300px]">
              Routing, budgets, self-hosting and everything in between.
            </p>
          </div>

          <div className="reveal">
            {items.map((item, i) => {
              const isOpen = open === i
              return (
                <div
                  key={item.q}
                  className={`border-t border-rule ${i === items.length - 1 ? 'border-b' : ''}`}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      className="group flex w-full items-start gap-[clamp(12px,1.6vw,20px)] py-[clamp(16px,1.7vw,22px)] text-left"
                    >
                      <span className="micro mt-[3px] w-4 shrink-0 text-ink-mute">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="flex-1 text-[clamp(14px,1.15vw,17px)] font-medium tracking-[-0.01em] text-ink transition-colors group-hover:text-orange">
                        {item.q}
                      </span>
                      <PlusIcon open={isOpen} />
                    </button>
                  </h3>

                  <div
                    id={`faq-panel-${i}`}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[560px] pr-8 pb-[clamp(18px,2vw,26px)] pl-[clamp(28px,2.6vw,36px)] text-[clamp(13px,1vw,15px)] leading-relaxed text-ink-soft">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="rail" aria-hidden="true" />
    </section>
  )
}
