const frames = [400, 330, 262, 194, 126]

const orangeSegments: Record<number, string[]> = {
  400: ['M -188 -200 H -54', 'M 200 96 V 168'],
  330: ['M 12 -165 H 118', 'M -165 -74 V 6'],
  262: ['M 96 131 H 22', 'M -131 -96 V -24'],
  194: ['M -97 -97 H -41', 'M 97 41 V 97'],
  126: ['M -63 -16 V 40', 'M 16 -63 H 63'],
}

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

      {frames.map((size, i) => {
        const h = size / 2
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
            {orangeSegments[size].map((d) => (
              <path
                key={d}
                d={d}
                stroke="#ff4d00"
                strokeWidth={i < 2 ? 2.6 : 2}
                strokeOpacity="0.9"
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
