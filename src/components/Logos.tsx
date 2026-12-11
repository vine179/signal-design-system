import {
  HexbyteMark,
  LoomstackMark,
  ParcelMark,
  QuantaMark,
  RelaylaneMark,
} from './Icons'

const logos = [
  { name: 'Relaylane', Mark: RelaylaneMark, upper: false },
  { name: 'Quanta', Mark: QuantaMark, upper: true },
  { name: 'hexbyte', Mark: HexbyteMark, upper: false },
  { name: 'Loomstack', Mark: LoomstackMark, upper: false },
  { name: 'Parcel/AI', Mark: ParcelMark, upper: true },
]

export function Logos() {
  return (
    <section className="row border-t border-rule">
      <div className="rail" aria-hidden="true" />

      <div className="col">
        <div className="flex min-h-[clamp(92px,8.6vw,128px)] flex-wrap items-center justify-center gap-x-[clamp(24px,5vw,68px)] gap-y-6 px-5 py-7">
          {logos.map(({ name, Mark, upper }) => (
            <div
              key={name}
              className="logo-strip-item flex items-center gap-2.5"
            >
              <Mark size={17} />
              <span
                className={`text-[clamp(11px,0.9vw,13.5px)] tracking-[0.05em] ${
                  upper ? 'uppercase' : ''
                }`}
              >
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="rail" aria-hidden="true" />
    </section>
  )
}
