import type { CSSProperties } from 'react'
import { useCountUp, useInView } from '../lib/hooks'

type Stat = {
  value: number
  decimals: number
  prefix?: string
  suffix?: string
  label: string
}

const stats: Stat[] = [
  { value: 12, decimals: 0, suffix: 'M+', label: 'Agent runs per day' },
  { value: 99.99, decimals: 2, suffix: '%', label: 'Uptime' },
  { value: 40, decimals: 0, suffix: '%', label: 'Lower token spend' },
  { value: 10, decimals: 0, prefix: '<', label: 'Minutes to set up' },
]

const borders = ['', 'border-l', 'border-t', 'border-l border-t']

function CornerMarks() {
  return (
    <>
      <span className="absolute top-2 left-2 size-[7px] border-t border-l border-[#d3cdc2]" aria-hidden="true" />
      <span className="absolute top-2 right-2 size-[7px] border-t border-r border-[#d3cdc2]" aria-hidden="true" />
      <span className="absolute bottom-2 left-2 size-[7px] border-b border-l border-[#d3cdc2]" aria-hidden="true" />
      <span className="absolute right-2 bottom-2 size-[7px] border-r border-b border-[#d3cdc2]" aria-hidden="true" />
    </>
  )
}

function StatCell({
  stat,
  index,
  start,
}: {
  stat: Stat
  index: number
  start: boolean
}) {
  const value = useCountUp(stat.value, start, 1500 + index * 160)
  const final = `${stat.prefix ?? ''}${stat.value.toFixed(stat.decimals)}${stat.suffix ?? ''}`
  const display = `${stat.prefix ?? ''}${value.toFixed(stat.decimals)}${stat.suffix ?? ''}`

  return (
    <div
      className={`reveal relative flex min-h-[clamp(150px,13vw,210px)] flex-col justify-center border-rule px-[clamp(16px,2.2vw,34px)] py-[clamp(28px,3vw,48px)] ${borders[index]}`}
      style={{ '--d': `${index * 90}ms` } as CSSProperties}
    >
      <CornerMarks />
      <div
        className="stat-num font-mono text-[clamp(2.1rem,4.4vw,3.8rem)] leading-none font-normal tracking-[-0.04em] text-ink"
        aria-hidden="true"
      >
        {display}
      </div>
      <div className="micro mt-[clamp(12px,1.6vw,20px)] text-ink-soft" aria-hidden="true">
        {stat.label}
      </div>
      <span className="sr-only">
        {final} {stat.label}
      </span>
    </div>
  )
}

export function StatsBand() {
  const [ref, seen] = useInView<HTMLDivElement>(0.3)

  return (
    <section id="stats" className="row border-t border-rule" aria-label="Signal by the numbers">
      <div className="rail" aria-hidden="true" />

      <div className="col">
        <div ref={ref} className="grid grid-cols-2">
          {stats.map((stat, i) => (
            <StatCell key={stat.label} stat={stat} index={i} start={seen} />
          ))}
        </div>
      </div>

      <div className="rail" aria-hidden="true" />
    </section>
  )
}
