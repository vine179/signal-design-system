import { NoTraceIcon } from './Icons'
import { WithSignal } from './WithSignal'

type Stat = {
  stat?: string
  icon?: boolean
  title: string
  desc: string
}

const stats: Stat[] = [
  { stat: '40+', title: 'Scripts per team', desc: 'Every agent ships its own runner.' },
  { stat: '5', title: 'Places logs end up', desc: 'Or none, when it matters.' },
  { stat: '$0', title: 'Budget limits', desc: 'Token spend has no ceiling.' },
  { icon: true, title: 'Traces when it fails', desc: 'You hear about it from users.' },
]

export function Problem() {
  return (
    <section id="features" className="row dark">
      <div className="rail" aria-hidden="true" />

      <div className="col">
        <div className="px-[clamp(12px,1.05vw,14px)] pt-[clamp(46px,7.2vw,98px)] pb-[clamp(30px,3.8vw,48px)]">
          <span className="inline-flex items-center gap-2">
            <span className="size-[4px] bg-orange" aria-hidden="true" />
            <span className="micro text-[#b2ada4]">The problem</span>
          </span>

          <h2 className="display reveal mt-[clamp(18px,2vw,26px)] max-w-[16em] text-[clamp(1.85rem,3.55vw,3.35rem)] text-[#f6f3ed]">
            Agents don&rsquo;t fail loudly.
          </h2>

          <div className="reveal mt-[clamp(28px,3.6vw,54px)] grid grid-cols-1 gap-x-[clamp(24px,4vw,72px)] gap-y-[clamp(22px,2.8vw,40px)] sm:grid-cols-2">
            {stats.map((item) => (
              <div
                key={item.title}
                className="flex items-center gap-[clamp(14px,1.8vw,24px)]"
              >
                <div className="stat-tile flex size-[clamp(62px,6.6vw,96px)] shrink-0 items-center justify-center">
                  {item.icon ? (
                    <NoTraceIcon size={30} className="text-[#b9b4ab]" />
                  ) : (
                    <span className="stat-num text-[clamp(1.5rem,2.5vw,2.5rem)] font-normal text-[#9c978e]">
                      {item.stat}
                    </span>
                  )}
                </div>
                <div className="min-w-0">
                  <h3 className="text-[clamp(13px,1.05vw,16.5px)] font-medium tracking-[-0.015em] text-[#f1eee8]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[clamp(10px,0.72vw,12px)] leading-snug tracking-[0.005em] text-[#8c8880]">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <WithSignal />
      </div>

      <div className="rail" aria-hidden="true" />
    </section>
  )
}
