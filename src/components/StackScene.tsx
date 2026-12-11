import type { CSSProperties } from 'react'
import { diamondPath, plateGeometry } from '../lib/iso'
import { STACK_LAYERS } from '../lib/stack'

const CX = 282
const A = 158
const B = 68
const K = 0.18
const DEPTH = 16
const GAP = 82
const TOP = 170

const N = STACK_LAYERS.length
const delay = (i: number) => `calc(var(--stack-delay, 0ms) + ${i * 80}ms)`

type Tone = {
  top: string
  left: string
  right: string
  stroke: string
}

const idle: Tone = {
  top: '#fbf8f3',
  left: '#ded7cb',
  right: '#cbc3b6',
  stroke: '#cec6b9',
}

const hot: Tone = {
  top: '#fff3eb',
  left: '#f3b391',
  right: '#e7926e',
  stroke: '#ff4d00',
}

/** The delicate, single-weight Signal mark floating above the stack. */
function TraceMark({ seen }: { seen: boolean }) {
  const arms = Array.from({ length: 8 }, (_, i) => {
    const deg = i * 45
    const rad = (deg * Math.PI) / 180
    const cos = Math.cos(rad)
    const sin = Math.sin(rad)
    const x1 = cos * 6.5
    const y1 = sin * 6.5
    const x2 = cos * 24.5
    const y2 = sin * 24.5
    const cx = cos * 15.2 - sin * 2
    const cy = sin * 15.2 + cos * 2
    return `M ${x1.toFixed(2)} ${y1.toFixed(2)} Q ${cx.toFixed(2)} ${cy.toFixed(2)} ${x2.toFixed(2)} ${y2.toFixed(2)}`
  })

  return (
    <g
      transform="translate(452 96)"
      style={{
        opacity: seen ? 1 : 0,
        transition: 'opacity 1.2s var(--ease-out-expo) 520ms',
      }}
    >
      <g className="float-slower">
      <circle
        r="27.5"
        fill="none"
        stroke="#ff4d00"
        strokeWidth="0.55"
        strokeDasharray="1 5"
        opacity="0.5"
      />
      <path
        d="M -24 -13 A 27.5 27.5 0 1 1 -12 24.6"
        fill="none"
        stroke="#ff4d00"
        strokeWidth="0.65"
        strokeLinecap="round"
        opacity="0.34"
      />
      <g
        fill="none"
        stroke="#ff4d00"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.95"
      >
        {arms.map((d) => (
          <path key={d} d={d} />
        ))}
        <circle r="4.4" strokeWidth="1.05" />
      </g>
      <circle cx="30" cy="-14" r="0.9" fill="#ff4d00" opacity="0.65" />
      <circle cx="-31" cy="15" r="0.65" fill="#ff4d00" opacity="0.45" />
      </g>
    </g>
  )
}

export function StackScene({
  active,
  seen,
}: {
  active: number
  seen: boolean
}) {
  return (
    <svg
      viewBox="70 40 450 580"
      className="h-auto w-full"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="stack-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ff4d00" stopOpacity="0.24" />
          <stop offset="55%" stopColor="#ff4d00" stopOpacity="0.07" />
          <stop offset="100%" stopColor="#ff4d00" stopOpacity="0" />
        </radialGradient>
        <filter id="stack-shadow" x="-20%" y="-30%" width="140%" height="170%">
          <feDropShadow
            dx="0"
            dy="5"
            stdDeviation="5"
            floodColor="#7a7266"
            floodOpacity="0.16"
          />
        </filter>
      </defs>

      {/* floor contours + vertical axis, behind the stack */}
      <g stroke="#d8d1c5" strokeWidth="0.8" strokeDasharray="2 6">
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            d={diamondPath(CX, 548 + i * 8, 168 + i * 34, 66 + i * 13, 0.18)}
            opacity={0.62 - i * 0.14}
          />
        ))}
      </g>
      <line
        x1={CX}
        y1="104"
        x2={CX}
        y2="556"
        stroke="#d3ccc0"
        strokeWidth="0.8"
        strokeDasharray="1 7"
        opacity="0.55"
      />

      {/* left index rail */}
      <g
        className="hidden min-[640px]:block"
        style={{
          opacity: seen ? 1 : 0,
          transition: 'opacity 1s var(--ease-out-expo) 360ms',
        }}
      >
        <line
          x1={CX - A - 25}
          y1={TOP}
          x2={CX - A - 25}
          y2={TOP + (N - 1) * GAP}
          stroke="#d8d1c5"
          strokeWidth="0.8"
        />
      </g>

      {STACK_LAYERS.map((layer, i) => {
        const y = TOP + (N - 1 - i) * GAP
        const geo = plateGeometry(CX, y, A, B, K, DEPTH)
        const isActive = i === active
        const tone = isActive ? hot : idle
        const index = String(i + 1).padStart(2, '0')

        return (
          <g key={layer.id}>
            {/* hover glow */}
            <ellipse
              cx={CX}
              cy={y + 4}
              rx={A + 46}
              ry={B + 38}
              fill="url(#stack-glow)"
              style={{
                opacity: isActive && seen ? 1 : 0,
                transition: 'opacity 0.55s var(--ease-out-expo)',
              }}
            />

            <g
              style={{
                opacity: seen ? 1 : 0,
                transform: seen ? 'translateY(0)' : 'translateY(20px)',
                transition: `opacity 0.9s var(--ease-out-expo) ${delay(i)}, transform 0.9s var(--ease-out-expo) ${delay(i)}`,
              } as CSSProperties}
            >
              <g
                style={{
                  transform: isActive ? 'translateY(-8px)' : 'translateY(0)',
                  transition: 'transform 0.55s var(--ease-out-expo)',
                }}
              >
                <g filter="url(#stack-shadow)">
                  <path d={geo.left} fill={tone.left} />
                  <path d={geo.right} fill={tone.right} />
                  <path
                    d={geo.top}
                    fill={tone.top}
                    stroke={tone.stroke}
                    strokeWidth={isActive ? 1.35 : 1}
                  />
                </g>

                {/* plate number + tick */}
                <g style={{ transition: 'opacity 0.4s ease' }}>
                  <line
                    x1={CX - A - 20}
                    y1={y}
                    x2={CX - A - 4}
                    y2={y}
                    stroke={isActive ? '#ff4d00' : '#a89f92'}
                    strokeWidth={isActive ? 1.1 : 0.8}
                  />
                  <text
                    x={CX - A - 30}
                    y={y + 3.5}
                    textAnchor="end"
                    fill={isActive ? '#ee4700' : '#5f5a53'}
                    fontFamily="JetBrains Mono, monospace"
                    className="stack-index-text"
                    fontWeight="500"
                    letterSpacing="0.08em"
                  >
                    {index}
                  </text>
                </g>

                {/* name to the right, desktop only */}
                <g className="hidden min-[640px]:block">
                  <line
                    x1={CX + A + 4}
                    y1={y}
                    x2={CX + A + 20}
                    y2={y}
                    stroke={isActive ? '#ff4d00' : '#a89f92'}
                    strokeWidth={isActive ? 1.1 : 0.8}
                  />
                  <text
                    x={CX + A + 27}
                    y={y + 3.5}
                    fill={isActive ? '#ee4700' : '#5f5a53'}
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="10"
                    fontWeight="500"
                    letterSpacing="0.1em"
                    style={{ textTransform: 'uppercase' }}
                  >
                    {layer.name}
                  </text>
                </g>

                {/* center pip */}
                <circle
                  cx={CX}
                  cy={y - 10}
                  r={isActive ? 2.6 : 1.9}
                  fill={isActive ? '#ff4d00' : '#b5ada0'}
                  style={{ transition: 'all 0.4s var(--ease-out-expo)' }}
                />
              </g>
            </g>
          </g>
        )
      })}

      <TraceMark seen={seen} />
    </svg>
  )
}
