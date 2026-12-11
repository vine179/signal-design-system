export function Hero() {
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

          <h1 id="hero-title" className="display hero-title text-ink">
            <span className="block">Every agent.</span>
            <span className="mt-[0.08em] block">
              One <span className="display-mono">control plane.</span>
            </span>
          </h1>

          <p className="copy mt-[clamp(28px,3.2vw,46px)] max-w-[440px]">
            Deploy, route and monitor AI agents in production from one place. No
            glue code, no scattered scripts, no guessing what your agents did at
            3 AM.
          </p>
        </div>
      </div>

      <div className="rail" aria-hidden="true" />
    </section>
  )
}
