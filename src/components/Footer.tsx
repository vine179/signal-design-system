import type { CSSProperties } from 'react'
import { ArrowUpRight, Asterisk } from './Icons'

const letters: Record<string, string[]> = {
  S: ['11111', '10000', '10000', '11110', '00001', '00001', '11111'],
  I: ['11111', '00100', '00100', '00100', '00100', '00100', '11111'],
  G: ['01110', '10001', '10000', '10111', '10001', '10001', '01110'],
  N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
}

const shades = ['#212120', '#262624', '#2b2b28', '#1d1d1b']
const hotShades = ['#ff4d00', '#ff6a26', '#e64500', '#ff8a4d']

const wordCells: { x: number; y: number; fill: string; hot: string }[] = []
const WORD = 'SIGNAL'
for (let li = 0; li < WORD.length; li += 1) {
  const grid = letters[WORD[li]]
  for (let row = 0; row < grid.length; row += 1) {
    for (let col = 0; col < grid[row].length; col += 1) {
      if (grid[row][col] !== '1') continue
      const tone = (row * 3 + col + li * 2) % shades.length
      wordCells.push({
        x: li * 6 + col,
        y: row,
        fill: shades[tone],
        hot: hotShades[tone],
      })
    }
  }
}

function SignalWordmark() {
  return (
    <svg
      viewBox="-0.4 -0.4 35.8 7.8"
      className="wordmark h-auto w-full"
      aria-hidden="true"
      focusable="false"
    >
      {/* full-box hover target */}
      <rect
        x="-0.4"
        y="-0.4"
        width="35.8"
        height="7.8"
        fill="transparent"
        pointerEvents="all"
      />
      {wordCells.map((cell) => (
        <rect
          key={`${cell.x}-${cell.y}`}
          x={cell.x + 0.05}
          y={cell.y + 0.05}
          width="0.9"
          height="0.9"
          fill={cell.fill}
          className="word-cell"
          style={
            {
              '--hot': cell.hot,
            } as CSSProperties
          }
        />
      ))}
    </svg>
  )
}

const links = [
  { label: 'Product', href: '/product' },
  { label: 'How it works', href: '/how-it-works' },
  { label: 'Runtime', href: '/runtime' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Docs', href: '/docs' },
  { label: 'FAQ', href: '/#faq' },
]

export function Footer() {
  return (
    <footer className="row dark border-t border-[#1f1f1f]">
      <div className="rail" aria-hidden="true" />

      <div className="col">
        <div className="grid lg:grid-cols-[0.92fr_1.08fr]">
          <div className="flex items-end px-[clamp(16px,1.6vw,24px)] pt-[clamp(30px,4vw,58px)] pb-[clamp(24px,3vw,40px)]">
            <a
              href="mailto:hello@signal.dev"
              className="group inline-flex items-start gap-3 text-[#f6f3ed] transition-colors hover:text-orange"
            >
              <span className="display text-[clamp(1.7rem,2.8vw,2.65rem)] leading-none">
                Request a demo
              </span>
              <ArrowUpRight
                size={22}
                className="mt-1 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 border-t border-[#232323] sm:grid-cols-3 lg:border-l lg:border-t-0"
          >
            {links.map((link, i) => (
              <a
                key={link.label}
                href={link.href}
                className={`group flex min-h-[clamp(84px,7.4vw,108px)] flex-col justify-between gap-6 border-b border-[#232323] px-4 py-3.5 transition-colors hover:bg-[#121211] ${
                  i % 2 === 1 ? 'max-sm:border-l' : ''
                } ${i % 3 !== 0 ? 'sm:border-l' : ''} ${
                  i >= 2 ? 'max-sm:border-t' : ''
                } ${i >= 3 ? 'sm:border-t' : ''}`}
              >
                <span className="micro text-[#8f8a82]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="flex items-center justify-between gap-2 text-[clamp(12.5px,1vw,15px)] text-[#e6e1d9] transition-colors group-hover:text-orange">
                  {link.label}
                  <ArrowUpRight
                    size={12}
                    className="text-[#8f8a82] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-orange"
                  />
                </span>
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-3 border-t border-[#232323] px-[clamp(12px,1.05vw,14px)] py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-[clamp(16px,7vw,110px)] gap-y-2">
            <a
              href="/"
              className="group flex items-center gap-[8px] text-[#f6f3ed]"
              aria-label="Signal home"
            >
              <Asterisk
                size={17}
                className="transition-transform duration-500 group-hover:rotate-90"
              />
              <span className="text-[15.5px] font-medium tracking-[-0.03em]">
                Signal
              </span>
            </a>
            <span className="micro text-[#8f8a82]">
              The infrastructure layer for AI agents.
            </span>
          </div>

          <span className="micro text-[#8f8a82]">
            Designed by{' '}
            <a
              href="https://vine8.me/"
              target="_blank"
              rel="noreferrer"
              className="text-[#c9c3b9] underline decoration-[#4a463f] underline-offset-[3px] transition-colors hover:text-orange hover:decoration-orange"
            >
              Vine8
            </a>
          </span>
        </div>

        <div className="overflow-hidden px-[clamp(12px,1.05vw,14px)] pt-[clamp(26px,3.4vw,46px)]">
          <SignalWordmark />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#232323] px-[clamp(12px,1.05vw,14px)] py-4">
          <p className="micro text-[#8f8a82]">© 2026 Signal Labs, Inc.</p>
          <div className="flex flex-wrap items-center gap-2.5">
            {[
              { label: 'Design system', href: '/design-system' },
              { label: 'Privacy', href: '/' },
              { label: 'Terms', href: '/' },
              { label: 'DPA', href: '/' },
            ].map((item, i) => (
              <span key={item.label} className="flex items-center gap-2.5">
                {i > 0 && (
                  <span className="size-[2px] bg-[#4a463f]" aria-hidden="true" />
                )}
                <a
                  href={item.href}
                  className="micro text-[#8f8a82] transition-colors hover:text-[#f6f3ed]"
                >
                  {item.label}
                </a>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="rail" aria-hidden="true" />
    </footer>
  )
}
