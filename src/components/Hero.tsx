import { useRef, useState } from 'react'
import { ArrowUpRight, Asterisk, CheckIcon, CopyIcon, PixelSpark } from './Icons'

const CMD = 'npm install @signal/sdk'

export function Hero() {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CMD)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = CMD
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      try {
        document.execCommand('copy')
      } catch {
        /* noop */
      }
      document.body.removeChild(ta)
    }
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <section id="top" className="row" aria-labelledby="hero-title">
      <div className="rail" aria-hidden="true" />

      <div className="col">
        <div className="relative px-[clamp(6px,0.75vw,12px)] pt-[26px] pb-[clamp(28px,3vw,44px)]">
          {/* crop mark */}
          <span
            className="absolute top-0 left-0 block size-[13px] border-t-[1.5px] border-l-[1.5px] border-orange"
            aria-hidden="true"
          />

          <h1
            id="hero-title"
            className="display hero-title relative text-ink"
          >
            <PixelSpark
              size={28}
              className="spark absolute top-[0.3em] left-0 hidden text-ink sm:block"
            />
            <span className="block pl-0 sm:pl-[0.52em]">Every agent.</span>
            <span className="mt-[0.08em] block">
              One <span className="display-mono">control plane.</span>
            </span>
          </h1>

          <div className="mt-[clamp(28px,3.2vw,46px)] flex flex-col justify-between gap-8 md:flex-row md:items-start">
            <p className="copy max-w-[440px] md:max-w-[50%]">
              Deploy, route and monitor AI agents in production from one place.
              No glue code, no scattered scripts, no guessing what your agents
              did at 3 AM.
            </p>

            <div className="w-full shrink-0 md:w-[clamp(250px,27vw,310px)]">
              <div className="flex flex-wrap items-center gap-x-[clamp(14px,1.5vw,22px)] gap-y-3">
                <a href="/pricing" className="btn btn-dark group">
                  <Asterisk
                    size={15}
                    className="text-orange transition-transform duration-500 group-hover:rotate-90"
                  />
                  Start free trial
                </a>
                <a
                  href="/docs"
                  className="group inline-flex items-center gap-1.5 text-[clamp(12.5px,0.95vw,15px)] font-medium tracking-[-0.01em] text-ink"
                >
                  Read the docs
                  <ArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>

              <button
                type="button"
                onClick={copy}
                className="group mt-4 flex items-center gap-2 text-left"
                aria-label={`Copy install command: ${CMD}`}
              >
                <span className="font-mono text-[clamp(10px,0.85vw,12.5px)] tracking-[0.01em] text-ink-soft">
                  <span className="text-ink-mute">$ </span>
                  {CMD}
                </span>
                <span className="text-ink-mute transition-colors group-hover:text-orange">
                  {copied ? (
                    <CheckIcon size={13} className="text-orange" />
                  ) : (
                    <CopyIcon size={13} />
                  )}
                </span>
                <span className="sr-only" aria-live="polite">
                  {copied ? 'Copied' : ''}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="rail" aria-hidden="true" />
    </section>
  )
}
