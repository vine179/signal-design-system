import type { CSSProperties } from 'react'
import { ArrowUpRight } from '../components/Icons'
import { DotMark } from '../components/Page'

const links = [
  { label: 'Product', href: '/product', note: 'Clarity across the fleet' },
  { label: 'How it works', href: '/how-it-works', note: 'Four moves, no glue' },
  { label: 'Runtime', href: '/runtime', note: 'The five-layer stack' },
  { label: 'Pricing', href: '/pricing', note: 'Usage, not seats' },
  { label: 'Docs', href: '/docs', note: 'Ten-minute quickstart' },
]

export function NotFoundPage() {
  return (
    <section className="row border-b border-rule">
      <div className="rail" aria-hidden="true" />

      <div className="col">
        <div className="grid items-start gap-[clamp(32px,4vw,64px)] px-[clamp(12px,1.05vw,14px)] py-[clamp(48px,6.4vw,104px)] lg:grid-cols-[1.05fr_0.95fr]">
          <div className="reveal">
            <span className="inline-flex items-center gap-2">
              <span className="size-[4px] bg-orange" aria-hidden="true" />
              <span className="micro text-ink-soft">404</span>
            </span>

            <h1 className="display mt-[clamp(14px,1.8vw,22px)] max-w-[9em] text-[clamp(2.4rem,5vw,4.5rem)] text-ink">
              This route does not resolve.
            </h1>

            <p className="copy mt-[clamp(16px,2vw,24px)] max-w-[420px]">
              The page you asked for is not in the ledger. Pick a destination below,
              or head back to the front page and start again.
            </p>

            <div className="mt-[clamp(22px,2.8vw,34px)] flex flex-wrap items-center gap-3">
              <a href="/" className="btn btn-dark">
                Back to home
                <ArrowUpRight />
              </a>
              <a href="/docs" className="btn btn-ghost">
                Search the docs
              </a>
            </div>
          </div>

          <nav aria-label="Site" className="reveal" style={{ '--d': '120ms' } as CSSProperties}>
            <div className="flex items-center justify-between border-b border-rule pb-3">
              <span className="micro text-ink-mute">Where to next</span>
              <DotMark className="text-[#6f6a64]" />
            </div>
            <ul>
              {links.map((link) => (
                <li key={link.href} className="border-b border-rule">
                  <a
                    href={link.href}
                    className="group flex items-baseline justify-between gap-4 py-[clamp(13px,1.4vw,18px)]"
                  >
                    <span className="text-[clamp(14px,1.1vw,16px)] font-medium tracking-[-0.015em] text-ink transition-colors group-hover:text-orange">
                      {link.label}
                    </span>
                    <span className="micro flex items-center gap-2 text-ink-mute">
                      {link.note}
                      <ArrowUpRight
                        size={11}
                        className="text-ink-mute transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-orange"
                      />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="rail" aria-hidden="true" />
    </section>
  )
}
