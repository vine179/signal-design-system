import type { CSSProperties, ReactNode } from 'react'
import { ArrowUpRight } from './Icons'
import { useReducedMotion } from '../lib/hooks'

const SPOKE_ANGLES = Array.from({ length: 12 }, (_, i) => (i * 30 * Math.PI) / 180)
const SPOKE_SPEEDS = [3.4, 4.6, 2.8, 5.2, 3.9, 4.2, 3.1, 5.5, 2.6, 4.9, 3.7, 4.4]

const cornerMarks = [
  'top-2 left-2 border-t border-l',
  'top-2 right-2 border-t border-r',
  'bottom-2 left-2 border-b border-l',
  'bottom-2 right-2 border-b border-r',
]

export function DotMark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 18 18"
      width="18"
      height="18"
      aria-hidden="true"
      className={className}
    >
      {Array.from({ length: 16 }, (_, i) => {
        const x = (i % 4) * 4.4 + 2
        const y = Math.floor(i / 4) * 4.4 + 2
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={i % 5 === 0 ? 1.25 : 0.9}
            fill="currentColor"
            opacity={i % 4 === 0 ? 0.85 : 0.4}
          />
        )
      })}
    </svg>
  )
}

export function FigureFrame({
  caption,
  note,
  children,
  className = '',
}: {
  caption: string
  note?: string
  children: ReactNode
  className?: string
}) {
  return (
    <figure
      className={`relative border border-rule bg-[#f8f5ef] p-[clamp(10px,1.4vw,18px)] ${className}`}
    >
      {cornerMarks.map((c) => (
        <span
          key={c}
          className={`absolute size-2 border-[#cfc9be] ${c}`}
          aria-hidden="true"
        />
      ))}
      <figcaption className="micro mb-[clamp(8px,1.2vw,14px)] flex items-center justify-between gap-4 text-ink-mute">
        <span>{caption}</span>
        {note && <span>{note}</span>}
      </figcaption>
      {children}
    </figure>
  )
}

export function PageHero({
  eyebrow,
  title,
  copy,
  actions,
  visual,
}: {
  eyebrow: string
  title: ReactNode
  copy: string
  actions?: ReactNode
  visual?: ReactNode
}) {
  return (
    <section className="row border-b border-rule">
      <div className="rail" aria-hidden="true" />

      <div className="col">
        <div className="grid items-center gap-[clamp(28px,3.8vw,56px)] px-[clamp(12px,1.05vw,14px)] py-[clamp(34px,4.6vw,72px)] lg:grid-cols-[1.02fr_0.98fr]">
          <div className="reveal">
            <span className="inline-flex items-center gap-2">
              <span className="size-[4px] bg-orange" aria-hidden="true" />
              <span className="micro text-ink-soft">{eyebrow}</span>
            </span>

            <h1 className="display mt-[clamp(14px,1.8vw,22px)] max-w-[11.6em] text-[clamp(2.45rem,5vw,4.7rem)] text-ink">
              {title}
            </h1>

            <p className="copy mt-[clamp(16px,2vw,24px)] max-w-[440px]">
              {copy}
            </p>

            {actions && (
              <div className="mt-[clamp(22px,2.8vw,34px)] flex flex-wrap items-center gap-3">
                {actions}
              </div>
            )}
          </div>

          {visual && (
            <div
              className="reveal mx-auto w-full max-w-[520px] min-w-0 lg:mx-0 lg:max-w-none"
              style={{ '--d': '120ms' } as CSSProperties}
            >
              {visual}
            </div>
          )}
        </div>
      </div>

      <div className="rail" aria-hidden="true" />
    </section>
  )
}

export function PageSection({
  children,
  dark = false,
  className = '',
  id,
}: {
  children: ReactNode
  dark?: boolean
  className?: string
  id?: string
}) {
  return (
    <section id={id} className={`row border-t border-rule ${dark ? 'dark' : ''} ${className}`}>
      <div className="rail" aria-hidden="true" />
      <div className="col">{children}</div>
      <div className="rail" aria-hidden="true" />
    </section>
  )
}

export function SectionIntro({
  eyebrow,
  title,
  copy,
  dark = false,
  children,
}: {
  eyebrow: string
  title: ReactNode
  copy?: string
  dark?: boolean
  children?: ReactNode
}) {
  return (
    <div className="reveal">
      <span className="inline-flex items-center gap-2">
        <span className="size-[4px] bg-orange" aria-hidden="true" />
        <span className={`micro ${dark ? 'text-[#b2ada4]' : 'text-ink-soft'}`}>
          {eyebrow}
        </span>
      </span>
      <h2
        className={`display mt-[clamp(14px,1.6vw,20px)] max-w-[13em] text-[clamp(2rem,3.55vw,3.35rem)] ${
          dark ? 'text-[#f6f3ed]' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {copy && (
        <p
          className={`copy mt-[clamp(12px,1.6vw,20px)] max-w-[420px] ${
            dark ? 'copy-dark' : ''
          }`}
        >
          {copy}
        </p>
      )}
      {children}
    </div>
  )
}

export function FeatureCard({
  title,
  copy,
  art,
  delay = 0,
}: {
  title: string
  copy: string
  art: ReactNode
  delay?: number
}) {
  return (
    <article
      className="card-notch reveal relative flex flex-col border border-rule bg-[#fbfaf7] p-[clamp(16px,1.5vw,22px)] transition-colors duration-300 hover:border-[#cfc7ba]"
      style={{ '--d': `${delay}ms` } as CSSProperties}
    >
      <span
        className="pointer-events-none absolute top-0 right-0 h-[22px] w-[22px]"
        aria-hidden="true"
      >
        <svg viewBox="0 0 22 22" className="h-full w-full">
          <path d="M0 0H22L22 22Z" fill="#f4f1eb" />
          <path d="M0 0L22 22" stroke="#e0dbd2" strokeWidth="1" />
        </svg>
      </span>

      <div className="flex items-start justify-between gap-3 pr-4">
        <h3 className="micro max-w-[9.5em] leading-[1.5] text-ink">{title}</h3>
        <DotMark className="mt-0.5 shrink-0 text-[#6f6a64]" />
      </div>

      <p className="mt-[clamp(18px,2.4vw,34px)] text-[clamp(12.5px,0.92vw,14px)] leading-[1.55] text-ink-soft">
        {copy}
      </p>

      <div className="mt-auto pt-[clamp(20px,2.6vw,32px)]">
        <div className="relative aspect-[4/3] overflow-hidden border border-rule bg-[#f6f2ea]">
          {art}
        </div>
      </div>
    </article>
  )
}

export function PageCta({
  eyebrow = 'Get started',
  title,
  copy,
  primary = { label: 'Start free', href: '/pricing' },
  secondary = { label: 'Talk to an engineer', href: 'mailto:hello@signal.dev' },
}: {
  eyebrow?: string
  title: ReactNode
  copy: string
  primary?: { label: string; href: string }
  secondary?: { label: string; href: string }
}) {
  const reduced = useReducedMotion()

  return (
    <PageSection dark>
      <div className="grid items-center gap-[clamp(28px,4vw,56px)] px-[clamp(12px,1.05vw,14px)] py-[clamp(44px,6vw,86px)] lg:grid-cols-[1.1fr_0.9fr]">
        <div className="reveal">
          <span className="inline-flex items-center gap-2">
            <span className="size-[4px] bg-orange" aria-hidden="true" />
            <span className="micro text-[#b2ada4]">{eyebrow}</span>
          </span>
          <h2 className="display mt-[clamp(14px,1.6vw,20px)] max-w-[10em] text-[clamp(2rem,3.7vw,3.5rem)] text-[#f6f3ed]">
            {title}
          </h2>
          <p className="copy copy-dark mt-[clamp(14px,1.6vw,20px)] max-w-[380px]">
            {copy}
          </p>
          <div className="mt-[clamp(22px,2.8vw,34px)] flex flex-wrap gap-3">
            <a href={primary.href} className="btn btn-light">
              {primary.label}
              <ArrowUpRight />
            </a>
            <a
              href={secondary.href}
              className="btn btn-ghost"
            >
              {secondary.label}
            </a>
          </div>
        </div>

        <div className="relative hidden lg:block" aria-hidden="true">
          <span className="absolute top-1/2 left-1/2 size-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#242424]" />
          <span className="absolute top-1/2 left-1/2 size-[190px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#242424]" />
          <svg
            viewBox="0 0 200 200"
            className="mx-auto h-auto w-[240px]"
            fill="none"
            stroke="#ff4d00"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.8"
          >
            <g opacity="0.5">
              {SPOKE_ANGLES.map((rad, i) => (
                <line
                  key={i}
                  x1={100 + Math.cos(rad) * 34}
                  y1={100 + Math.sin(rad) * 34}
                  x2={100 + Math.cos(rad) * 86}
                  y2={100 + Math.sin(rad) * 86}
                />
              ))}
            </g>

            {!reduced &&
              SPOKE_ANGLES.map((rad, i) => (
                <line
                  key={`pulse-${i}`}
                  x1={100 + Math.cos(rad) * 34}
                  y1={100 + Math.sin(rad) * 34}
                  x2={100 + Math.cos(rad) * 86}
                  y2={100 + Math.sin(rad) * 86}
                  strokeWidth="1.6"
                  strokeDasharray="11 41"
                  style={{
                    animation: `spoke-out ${SPOKE_SPEEDS[i]}s linear infinite`,
                    animationDelay: `-${((i * 0.61) % SPOKE_SPEEDS[i]).toFixed(2)}s`,
                  }}
                />
              ))}

            <circle cx="100" cy="100" r="22" strokeDasharray="1 5" />
            <circle cx="100" cy="100" r="5" />
          </svg>
        </div>
      </div>
    </PageSection>
  )
}
