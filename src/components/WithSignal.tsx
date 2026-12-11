import { useInView, useCountUp } from '../lib/hooks'
import { Asterisk } from './Icons'
import { IsoScene } from './IsoScene'

function RecoveryTime() {
  const [ref, seen] = useInView<HTMLSpanElement>(0.6)
  const value = useCountUp(4.2, seen, 1300)

  return (
    <span
      ref={ref}
      className="stat-num text-orange tabular-nums"
      aria-label="4.2 seconds"
    >
      {value.toFixed(1)}s
    </span>
  )
}

export function WithSignal() {
  return (
    <div>
      <div className="grid gap-[clamp(18px,2.4vw,32px)] px-[clamp(12px,1.05vw,14px)] pt-[clamp(30px,3.6vw,50px)] pb-[clamp(34px,4.4vw,64px)] lg:grid-cols-[1.05fr_1fr] lg:items-center">
        <div className="reveal">
          <span className="inline-flex items-center gap-2">
            <span className="size-[4px] bg-orange" aria-hidden="true" />
            <span className="micro text-orange">With Signal</span>
          </span>

          <h3 className="display mt-[clamp(14px,1.6vw,20px)] max-w-[9.4em] text-[clamp(1.65rem,2.95vw,2.9rem)] text-[#f6f3ed]">
            Traced, fixed and rerouted in <RecoveryTime />.
          </h3>

          <div className="mt-[clamp(22px,2.6vw,34px)] flex flex-wrap items-center gap-x-5 gap-y-3">
            <a href="/pricing" className="btn btn-light group">
              <Asterisk
                size={15}
                className="text-orange transition-transform duration-500 group-hover:rotate-90"
              />
              Start free trial
            </a>
            <span className="micro text-[#8f8a82]">
              No credit card required
            </span>
          </div>
        </div>

        <div className="reveal relative mx-auto -mb-[clamp(16px,2.4vw,32px)] w-full max-w-[560px] lg:-my-[clamp(16px,2.4vw,32px)] lg:max-w-none">
          <IsoScene className="w-full" />
        </div>
      </div>
    </div>
  )
}
