import type { CSSProperties } from 'react'

/**
 * Concentric squares, each with two travelling orange segments.
 * Every segment has its own length and duration, so all ten move at
 * different speeds. A segment advances one full perimeter per cycle,
 * which makes the loop seamless.
 */
const squares = [
  { size: 400, dashes: [{ length: 134, duration: 24 }, { length: 72, duration: 17 }] },
  { size: 330, dashes: [{ length: 106, duration: 14 }, { length: 80, duration: 10 }] },
  { size: 262, dashes: [{ length: 74, duration: 12 }, { length: 72, duration: 8 }] },
  { size: 194, dashes: [{ length: 56, duration: 9 }, { length: 56, duration: 6.5 }] },
  { size: 126, dashes: [{ length: 56, duration: 7 }, { length: 47, duration: 4.5 }] },
]

export function RadarMark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="-230 -230 460 460"
      className={`h-auto w-full ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <pattern id="radar-dots" width="11" height="11" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.9" fill="#2c2c29" />
        </pattern>
        <filter id="radar-glow" x="-120%" y="-120%" width="340%" height="340%">
          <feDropShadow dx="0" dy="0" stdDeviation="7" floodColor="#ff4d00" floodOpacity="0.6" />
        </filter>
      </defs>

      <rect x="-230" y="-230" width="460" height="460" fill="url(#radar-dots)" />

      {squares.map(({ size, dashes }, i) => {
        const h = size / 2
        const perimeter = size * 4

        return (
          <g key={size}>
            <rect
              x={-h}
              y={-h}
              width={size}
              height={size}
              stroke={i === 0 ? '#2f2f2b' : '#252523'}
              strokeWidth="1"
            />
            {dashes.map(({ length, duration }, j) => (
              <path
                key={j}
                d={`M ${-h} ${-h} H ${h} V ${h} H ${-h} Z`}
                stroke="#ff4d00"
                strokeWidth={i < 2 ? 2.6 : 2}
                strokeOpacity="0.9"
                style={
                  {
                    strokeDasharray: `${length} ${perimeter - length}`,
                    '--radar-loop': `${-perimeter}px`,
                    animation: `radar-square-flow ${duration}s linear infinite`,
                    animationDelay: `-${((j === 0 ? 0.12 : 0.58) * duration + i * 0.37).toFixed(2)}s`,
                  } as CSSProperties
                }
              />
            ))}
          </g>
        )
      })}

      <rect x="-42" y="-42" width="84" height="84" stroke="#3a2a20" strokeWidth="1" />
      <rect x="-31" y="-31" width="62" height="62" stroke="#ff4d00" strokeWidth="1.4" />
      <rect x="-24" y="-24" width="48" height="48" fill="#171411" />

      <g fill="#ff4d00" filter="url(#radar-glow)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <rect
            key={deg}
            x="-1.9"
            y="-16"
            width="3.8"
            height="11"
            rx="1.9"
            transform={`rotate(${deg})`}
          />
        ))}
      </g>

      <circle cx="-136" cy="118" r="2.4" fill="#ff4d00" />
      <circle cx="148" cy="-136" r="1.8" fill="#ff4d00" opacity="0.7" />
    </svg>
  )
}
