type IconProps = {
  className?: string
  size?: number
}

/** Signal mark: eight thick arms with a hollow core. */
export function Asterisk({ className = '', size = 18 }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <rect
          key={deg}
          x="10.7"
          y="2"
          width="2.6"
          height="7.2"
          rx="1.3"
          transform={`rotate(${deg} 12 12)`}
        />
      ))}
    </svg>
  )
}

/** The little pixel spark that leads the hero headline. */
export function PixelSpark({ className = '', size = 30 }: IconProps) {
  const cells: [number, number, number][] = [
    [0, 10, 5],
    [5, 5, 5],
    [10, 0, 5],
    [15, 5, 5],
    [20, 10, 5],
    [15, 15, 5],
    [10, 20, 5],
    [5, 15, 5],
    [10, 10, 5],
  ]
  return (
    <svg
      viewBox="0 0 25 25"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      {cells.map(([x, y, s], i) => (
        <rect key={i} x={x} y={y} width={s} height={s} />
      ))}
    </svg>
  )
}

export function ArrowUpRight({ className = '', size = 13 }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M4.5 11.5 11.5 4.5" />
      <path d="M5.5 4.5h6v6" />
    </svg>
  )
}

export function CopyIcon({ className = '', size = 12 }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="5.5" y="5.5" width="7.5" height="7.5" rx="1" />
      <path d="M10.5 3.5H4a1.5 1.5 0 0 0-1.5 1.5v6.5" />
    </svg>
  )
}

export function CheckIcon({ className = '', size = 12 }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="m3 8.5 3.2 3.2L13 4.8" />
    </svg>
  )
}

/* ---------- pipeline node glyphs ---------- */

export function RetrieveIcon({ className = '', size = 14 }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="2.5" y="3" width="11" height="10" rx="1.5" />
      <path d="M5.2 6h5.6M5.2 8.4h5.6M5.2 10.8h3.4" />
    </svg>
  )
}

export function ToolCallIcon({ className = '', size = 12 }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <circle cx="8" cy="3.4" r="1.7" />
      <circle cx="8" cy="12.6" r="1.7" />
      <circle cx="3.4" cy="8" r="1.7" />
      <circle cx="12.6" cy="8" r="1.7" />
      <circle cx="8" cy="8" r="1.15" />
    </svg>
  )
}

export function VerifyIcon({ className = '', size = 14 }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="2.5" y="2.5" width="11" height="11" rx="1.5" />
      <path d="m5.6 5.6 4.8 4.8M10.4 5.6l-4.8 4.8" />
    </svg>
  )
}

export function RespondIcon({ className = '', size = 14 }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M8 13V3.6" />
      <path d="M4.2 7.2 8 3.4l3.8 3.8" />
    </svg>
  )
}

export function NoTraceIcon({ className = '', size = 22 }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="8.5" />
      <path d="M6.5 17.5 17.5 6.5" />
    </svg>
  )
}

/* ---------- customer glyphs ---------- */

export function RelaylaneMark({ className = '', size = 17 }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 3v18M3.8 7.5l16.4 9M3.8 16.5l16.4-9" />
      <path d="M12 3v4M12 17v4" opacity=".45" />
    </svg>
  )
}

export function QuantaMark({ className = '', size = 16 }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <rect x="2" y="2" width="7" height="7" rx="1" />
      <rect x="11" y="2" width="7" height="7" rx="1" opacity=".55" />
      <rect x="2" y="11" width="7" height="7" rx="1" opacity=".55" />
      <rect x="11" y="11" width="7" height="7" rx="1" />
    </svg>
  )
}

export function HexbyteMark({ className = '', size = 18 }: IconProps) {
  return (
    <svg
      viewBox="0 0 22 22"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M11 2.4 19 7v9l-8 4.6L3 16V7l8-4.6Z" />
      <path d="M11 7v8" />
    </svg>
  )
}

export function LoomstackMark({ className = '', size = 18 }: IconProps) {
  return (
    <svg
      viewBox="0 0 22 22"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M2 6.5h12.5a3 3 0 1 0-3-2.6" />
      <path d="M2 11.5h16" />
      <path d="M2 16.5h9.5a3 3 0 1 1-3 2.6" />
    </svg>
  )
}

export function ParcelMark({ className = '', size = 17 }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M10 1.8 18 6.2v8.4L10 19l-8-4.4V6.2L10 1.8Zm0 2.5L4.4 7.4 10 10.5l5.6-3.1L10 4.3Z" />
    </svg>
  )
}

export function MenuIcon({ className = '', size = 18 }: IconProps) {
  return (
    <svg
      viewBox="0 0 18 18"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 5.5h12M3 12.5h12" />
    </svg>
  )
}

export function CloseIcon({ className = '', size = 18 }: IconProps) {
  return (
    <svg
      viewBox="0 0 18 18"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="m4.5 4.5 9 9M13.5 4.5l-9 9" />
    </svg>
  )
}
