import { CheckIcon } from './Icons'
import { ServerStack } from './ServerStack'
import { useCountUp, useInView } from '../lib/hooks'

const points = [
  '99.99% uptime SLA on Signal Cloud',
  'Versioned, isolated deploys with instant rollback',
  'Automatic horizontal scaling across regions',
]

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

function StatNumber({ stat, start }: { stat: Stat; start: boolean }) {
  const value = useCountUp(stat.value, start, 1500)
  const final = `${stat.prefix ?? ''}${stat.value.toFixed(stat.decimals)}${stat.suffix ?? ''}`
  const display = `${stat.prefix ?? ''}${value.toFixed(stat.decimals)}${stat.suffix ?? ''}`

  return (
    <div className="flex flex-col gap-[clamp(8px,0.8vw,12px)]">
      <span
        className="stat-num font-mono text-[clamp(1.8rem,3.1vw,3rem)] leading-none font-normal tracking-[-0.04em] text-ink"
        aria-hidden="true"
      >
        {display}
      </span>
      <span className="micro text-ink-soft" aria-hidden="true">
        {stat.label}
      </span>
      <span className="sr-only">
        {final} {stat.label}
      </span>
    </div>
  )
}

export function Reliability() {
  const [statsRef, statsSeen] = useInView<HTMLDivElement>(0.35)

  return (
    <section id="reliability" className="row border-t border-rule">
      <div className="rail" aria-hidden="true" />

      <div className="col">
        <div className="grid lg:grid-cols-[1.02fr_1fr]">
          <div className="hatch-fine relative flex items-center justify-center border-b border-rule px-[clamp(16px,3vw,48px)] py-[clamp(28px,3.6vw,52px)] lg:border-r lg:border-b-0">
            <span className="absolute top-3 left-3 size-2 border-t border-l border-[#cfc9be]" aria-hidden="true" />
            <span className="absolute top-3 right-3 size-2 border-t border-r border-[#cfc9be]" aria-hidden="true" />
            <span className="absolute bottom-3 left-3 size-2 border-b border-l border-[#cfc9be]" aria-hidden="true" />
            <span className="absolute right-3 bottom-3 size-2 border-r border-b border-[#cfc9be]" aria-hidden="true" />

            <div className="reveal w-full max-w-[460px]">
              <ServerStack />
            </div>
          </div>

          <div className="reveal flex flex-col justify-center px-[clamp(16px,2.2vw,34px)] py-[clamp(34px,5vw,72px)]">
            <h2 className="display text-[clamp(2rem,3.55vw,3.35rem)] text-ink">
              Reliability at <br />
              every scale.
            </h2>

            <p className="copy mt-[clamp(14px,1.6vw,20px)] max-w-[360px]">
              Built for uptime and isolation, from your first deploy to
              millions of runs a day.
            </p>

            <ul className="mt-[clamp(22px,3vw,38px)]">
              {points.map((point, i) => (
                <li
                  key={point}
                  className={`flex items-start gap-3 py-[clamp(14px,1.4vw,18px)] ${
                    i === 0 ? 'border-t' : ''
                  } border-b border-rule`}
                >
                  <CheckIcon size={13} className="mt-[5px] shrink-0 text-orange" />
                  <span className="text-[clamp(13px,1.05vw,15.5px)] leading-snug text-ink-soft">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          ref={statsRef}
          className="grid grid-cols-2 gap-x-[clamp(20px,3vw,56px)] gap-y-[clamp(24px,3vw,40px)] px-[clamp(16px,2.2vw,34px)] pt-[clamp(20px,2.6vw,40px)] pb-[clamp(34px,4.6vw,64px)] sm:grid-cols-4"
        >
          {stats.map((stat) => (
            <StatNumber key={stat.label} stat={stat} start={statsSeen} />
          ))}
        </div>
      </div>

      <div className="rail" aria-hidden="true" />
    </section>
  )
}
