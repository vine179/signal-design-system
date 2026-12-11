export function Ticker() {
  return (
    <section className="row" aria-label="Platform activity">
      <div className="rail" aria-hidden="true" />
      <div className="col">
        <div className="flex h-[46px] items-center justify-center px-4">
          <p className="micro text-center text-[#57534e]">
            Routed <span className="text-ink">12M+</span> agent runs this week
            <span className="ml-2 inline-block size-[3px] translate-y-[-2px] bg-orange live-dot" />
          </p>
        </div>
      </div>
      <div className="rail" aria-hidden="true" />
    </section>
  )
}
