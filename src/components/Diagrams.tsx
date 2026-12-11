import type { ReactNode } from 'react'

const C = {
  line: '#a39b90',
  soft: '#d9d2c6',
  fill: '#f0ebe1',
  left: '#e5dfd4',
  right: '#dad3c6',
  ink: '#0e0e0e',
  accent: '#ff4d00',
}

const svgProps = {
  fill: 'none',
  className: 'h-full w-full',
  preserveAspectRatio: 'xMidYMid meet',
  'aria-hidden': true as const,
}

const micro = {
  fontFamily: 'JetBrains Mono, monospace',
  fontSize: 9,
  fill: C.ink,
  letterSpacing: '0.08em',
}

const faint = {
  fontFamily: 'JetBrains Mono, monospace',
  fontSize: 7.5,
  fill: '#6f6a64',
  letterSpacing: '0.1em',
}

function IsoBar({
  cx,
  base,
  w,
  d,
  h,
  label,
  sub,
  accent = false,
}: {
  cx: number
  base: number
  w: number
  d: number
  h: number
  label: string
  sub?: string
  accent?: boolean
}) {
  const cy = base - h
  const top = `${cx},${cy - d} ${cx + w},${cy} ${cx},${cy + d} ${cx - w},${cy}`
  const left = `${cx - w},${cy} ${cx},${cy + d} ${cx},${base + d} ${cx - w},${base}`
  const right = `${cx},${cy + d} ${cx + w},${cy} ${cx + w},${base} ${cx},${base + d}`

  return (
    <g>
      <polygon points={left} fill={C.left} stroke={C.line} strokeWidth="0.9" />
      <polygon points={right} fill={C.right} stroke={C.line} strokeWidth="0.9" />
      <polygon
        points={top}
        fill={C.fill}
        stroke={accent ? C.accent : C.line}
        strokeWidth={accent ? 1.4 : 1}
      />
      <g transform={`rotate(-30 ${cx} ${cy - 1})`}>
        <text
          x={cx}
          y={cy - 3}
          textAnchor="middle"
          style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9.5, fill: C.ink }}
        >
          {label}
        </text>
        {sub && (
          <text
            x={cx}
            y={cy + 8}
            textAnchor="middle"
            style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 7, fill: '#7c756b' }}
          >
            {sub}
          </text>
        )}
      </g>
    </g>
  )
}

export function CostBars() {
  const bars = [
    { cx: 92, h: 48, label: '0.28k', accent: false },
    { cx: 166, h: 86, label: '0.55k', accent: false },
    { cx: 240, h: 124, label: '0.89k', accent: true },
  ]

  return (
    <svg viewBox="0 0 320 240" {...svgProps}>
      <g stroke={C.soft} strokeWidth="0.7" strokeDasharray="2 5">
        {[188, 200, 212].map((y) => (
          <path key={y} d={`M 18 ${y} H 302`} />
        ))}
        <path d="M 22 188 L 160 166 L 298 188 L 160 212 Z" opacity="0.7" />
        {[60, 120, 180, 240].map((x) => (
          <path key={x} d={`M ${x} 54 V 200`} opacity="0.28" />
        ))}
      </g>

      <path
        d="M 92 122 L 166 84 L 240 46"
        stroke={C.accent}
        strokeWidth="0.9"
        strokeDasharray="2 4"
        opacity="0.55"
      />

      {bars.map((b) => (
        <IsoBar
          key={b.cx}
          cx={b.cx}
          base={190}
          w={36}
          d={18}
          h={b.h}
          label={b.label}
          accent={b.accent}
        />
      ))}

      <g style={faint}>
        <text x="18" y="34" transform="rotate(-90 18 34)">
          TOKEN SPEND
        </text>
        <text x="252" y="226">
          PER AGENT
        </text>
      </g>
      <circle cx="240" cy="46" r="2.2" fill={C.accent} />
    </svg>
  )
}

const arc = (
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  a0: number,
  a1: number,
) => {
  const p = (a: number) => {
    const rad = (a * Math.PI) / 180
    return [cx + rx * Math.cos(rad), cy + ry * Math.sin(rad)]
  }
  const [x0, y0] = p(a0)
  const [x1, y1] = p(a1)
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0
  return `M ${x0.toFixed(2)} ${y0.toFixed(2)} A ${rx} ${ry} 0 ${large} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`
}

export function ComplianceGauge() {
  return (
    <svg viewBox="0 0 320 240" {...svgProps}>
      <g stroke={C.soft} strokeWidth="0.7" strokeDasharray="2 5">
        {[54, 88, 122, 156, 190].map((x) => (
          <path key={x} d={`M ${x} 32 V 208`} opacity="0.45" />
        ))}
        {[56, 106, 156, 206].map((y) => (
          <path key={y} d={`M 28 ${y} H 292`} opacity="0.45" />
        ))}
      </g>

      <g transform="rotate(-14 160 124)">
        <path
          d={arc(160, 124, 112, 58, 198, 340)}
          stroke="#ded8cd"
          strokeWidth="16"
          strokeLinecap="butt"
        />
        <path
          d={arc(160, 124, 112, 58, 328, 340)}
          stroke={C.ink}
          strokeWidth="16"
          strokeLinecap="butt"
        />
        <ellipse cx="160" cy="124" rx="112" ry="58" stroke={C.line} strokeWidth="0.9" />
        <ellipse cx="160" cy="124" rx="92" ry="47" stroke={C.soft} strokeWidth="0.8" />
        <ellipse cx="160" cy="124" rx="72" ry="37" stroke={C.soft} strokeWidth="0.7" />

        {Array.from({ length: 9 }, (_, i) => {
          const a = 198 + i * 17.75
          const rad = (a * Math.PI) / 180
          return (
            <line
              key={a}
              x1={160 + Math.cos(rad) * 128}
              y1={124 + Math.sin(rad) * 68}
              x2={160 + Math.cos(rad) * 138}
              y2={124 + Math.sin(rad) * 73}
              stroke={C.line}
              strokeWidth="0.8"
            />
          )
        })}

        <text
          x="160"
          y="109"
          textAnchor="middle"
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 7.5,
            fill: '#7c756b',
            letterSpacing: '0.2em',
          }}
        >
          HEALTH SCORE
        </text>
        <text
          x="160"
          y="141"
          textAnchor="middle"
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 30,
            fill: C.ink,
            letterSpacing: '-0.06em',
          }}
        >
          8.10
        </text>
        <line x1="134" y1="152" x2="186" y2="152" stroke={C.line} strokeWidth="0.7" />
        <circle cx="160" cy="162" r="1.7" fill={C.accent} />
      </g>

      <g style={faint}>
        <text x="26" y="222">
          CONTINUOUS POSTURE
        </text>
        <text x="220" y="42">
          NCUA / SOC 2
        </text>
      </g>
    </svg>
  )
}

export function PerformanceTrace() {
  return (
    <svg viewBox="0 0 320 240" {...svgProps}>
      <g stroke={C.soft} strokeWidth="0.7" strokeDasharray="2 5">
        {[48, 84, 120, 156, 192].map((x) => (
          <path key={x} d={`M ${x} 26 V 214`} opacity="0.5" />
        ))}
        {[46, 82, 118, 154, 190].map((y) => (
          <path key={y} d={`M 22 ${y} H 298`} opacity="0.5" />
        ))}
      </g>

      <g opacity="0.9">
        <polygon points="34,176 128,126 214,156 120,208" fill="#ece6dc" stroke={C.line} strokeWidth="0.8" />
        <polygon points="96,92 180,62 274,94 190,126" fill="#f2ede4" stroke={C.line} strokeWidth="0.8" />
        <polygon points="188,174 268,146 306,168 226,198" fill="none" stroke={C.soft} strokeWidth="0.8" strokeDasharray="2 4" />
      </g>

      <path d="M 22 64 V 204" stroke={C.line} strokeWidth="0.8" strokeDasharray="1 5" />
      <path d="M 30 156 L 82 138 L 128 150 L 190 108 L 238 78 L 298 92" stroke={C.ink} strokeWidth="1.3" />
      <path d="M 30 168 L 82 150 L 128 162 L 190 120 L 238 90 L 298 104" stroke={C.accent} strokeWidth="0.9" strokeDasharray="3 4" opacity="0.65" />

      {[
        [82, 138],
        [128, 150],
        [238, 78],
        [298, 92],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="2" fill={C.fill} stroke={C.ink} strokeWidth="0.9" />
      ))}

      <path d="M 190 36 V 208" stroke={C.ink} strokeWidth="0.8" strokeDasharray="1 4" />
      <circle cx="190" cy="108" r="5.2" fill={C.ink} />
      <circle cx="190" cy="108" r="9.5" stroke={C.ink} strokeWidth="0.6" opacity="0.35" />
      <circle cx="238" cy="78" r="2.4" fill={C.accent} />

      <g style={micro}>
        <text x="204" y="64">
          2.31s
        </text>
        <text x="204" y="76" style={faint}>
          P95
        </text>
      </g>
      <g style={faint}>
        <text x="24" y="34">
          RUN 12,408,224
        </text>
        <text x="222" y="226">
          SUCCESS 99.2%
        </text>
      </g>
    </svg>
  )
}

export function CapacityBars() {
  return (
    <svg viewBox="0 0 320 240" {...svgProps}>
      <g stroke={C.soft} strokeWidth="0.7" strokeDasharray="2 5">
        {[60, 96, 132, 168, 204].map((y) => (
          <path key={y} d={`M 28 ${y} H 296`} opacity="0.55" />
        ))}
        {[60, 100, 140, 180, 220, 260].map((x) => (
          <path key={x} d={`M ${x} 46 V 204`} opacity="0.25" />
        ))}
      </g>

      <g style={faint}>
        {[
          ['100%', 62],
          ['75%', 98],
          ['50%', 134],
          ['25%', 170],
        ].map(([t, y]) => (
          <text key={t} x="30" y={Number(y) - 4}>
            {t}
          </text>
        ))}
      </g>

      <g stroke={C.ink} strokeWidth="0.7" strokeDasharray="1 4">
        <path d="M 60 62 H 120" />
        <path d="M 60 134 H 120" />
        <path d="M 214 134 H 292" />
      </g>

      <IsoBar cx={124} base={192} w={58} d={29} h={112} label="SHERLOCK" sub="CAPACITY: 55%" accent />
      <IsoBar cx={236} base={192} w={44} d={22} h={76} label="JOY" sub="CAPACITY: 38%" />

      <path d="M 292 62 V 196" stroke={C.line} strokeWidth="0.8" strokeDasharray="1 5" />
      <path d="M 288 122 L 296 122 L 292 128 Z" fill={C.ink} />
      <circle cx="124" cy="80" r="2" fill={C.accent} />

      <g style={faint}>
        <text x="222" y="222">
          HEADROOM / REGION
        </text>
      </g>
    </svg>
  )
}

function FlowNode({
  x,
  y,
  label,
  sub,
  active = false,
}: {
  x: number
  y: number
  label: string
  sub: string
  active?: boolean
}) {
  const w = 108
  const h = 56
  return (
    <g>
      <path
        d={`M ${x} ${y} H ${x + w - 10} L ${x + w} ${y + 10} V ${y + h} H ${x} Z`}
        fill="#fbf8f3"
        stroke={active ? C.accent : C.line}
        strokeWidth={active ? 1.5 : 1}
      />
      <path
        d={`M ${x + w - 10} ${y} L ${x + w} ${y + 10}`}
        stroke={active ? C.accent : C.line}
        strokeWidth="0.9"
      />
      <text
        x={x + 10}
        y={y + 22}
        style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 10,
          fill: active ? C.accent : C.ink,
          letterSpacing: '0.08em',
        }}
      >
        {label}
      </text>
      <text
        x={x + 10}
        y={y + 37}
        style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 7.5,
          fill: '#6f6a64',
          letterSpacing: '0.06em',
        }}
      >
        {sub}
      </text>
      <circle cx={x + 10} cy={y + 46} r="1.8" fill={active ? C.accent : C.line} />
    </g>
  )
}

export function FlowDiagram() {
  return (
    <svg viewBox="0 0 620 330" {...svgProps}>
      <g stroke={C.soft} strokeWidth="0.7" strokeDasharray="2 6">
        {[80, 160, 240, 320, 400, 480, 560].map((x) => (
          <path key={x} d={`M ${x} 24 V 310`} opacity="0.5" />
        ))}
        {[60, 120, 180, 240, 300].map((y) => (
          <path key={y} d={`M 18 ${y} H 602`} opacity="0.5" />
        ))}
      </g>

      <path
        d="M 74 196 C 230 90 390 250 552 150"
        stroke={C.accent}
        strokeWidth="0.8"
        strokeDasharray="2 5"
        opacity="0.4"
      />

      <FlowNode x={24} y={150} label="REQUEST" sub="WEBHOOK / SDK" />
      <FlowNode x={145} y={95} label="ROUTER" sub="MODEL / POLICY" active />
      <FlowNode x={266} y={150} label="SANDBOX" sub="ISOLATED RUN" />
      <FlowNode x={387} y={95} label="TOOLS" sub="APIS / DATA" />
      <FlowNode x={508} y={150} label="RESPONSE" sub="STREAM / TRACE" />

      <g stroke={C.ink} strokeWidth="1" strokeDasharray="2 4" fill="none">
        <path d="M 132 178 L 145 145" />
        <path d="M 253 126 L 266 170" />
        <path d="M 374 178 L 387 145" />
        <path d="M 495 126 L 508 170" />
      </g>

      <g fill={C.ink}>
        {[
          [139, 161],
          [260, 148],
          [381, 161],
          [502, 148],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="2" />
        ))}
      </g>

      <g>
        <path
          d="M 208 206 L 236 190 L 264 206 L 236 222 Z"
          fill="#fbf8f3"
          stroke={C.line}
          strokeWidth="0.9"
        />
        <text
          x="236"
          y="209"
          textAnchor="middle"
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 7.5,
            fill: C.ink,
            letterSpacing: '0.06em',
          }}
        >
          BUDGET
        </text>
      </g>

      <path d="M 320 206 V 246" stroke={C.ink} strokeWidth="0.8" strokeDasharray="2 4" />
      <path d="M 337 246 H 497" stroke={C.ink} strokeWidth="0.8" strokeDasharray="2 4" />

      <g>
        <rect x="180" y="252" width="260" height="46" fill="#fbf8f3" stroke={C.line} strokeWidth="0.9" />
        <text
          x="192"
          y="268"
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 8,
            fill: '#6f6a64',
            letterSpacing: '0.12em',
          }}
        >
          TRACE / EVERY HOP
        </text>
        <g stroke={C.soft} strokeWidth="0.7" strokeDasharray="2 4">
          <path d="M 192 280 H 428" />
          <path d="M 192 288 H 408" />
        </g>
        <circle cx="430" cy="280" r="2" fill={C.accent} />
      </g>
    </svg>
  )
}

export function SpendCurve() {
  return (
    <svg viewBox="0 0 320 240" {...svgProps}>
      <defs>
        <pattern id="spend-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="5" stroke={C.line} strokeWidth="0.7" opacity="0.5" />
        </pattern>
      </defs>

      <g stroke={C.soft} strokeWidth="0.7" strokeDasharray="2 5">
        {[48, 88, 128, 168, 208].map((y) => (
          <path key={y} d={`M 36 ${y} H 296`} opacity="0.5" />
        ))}
        {[76, 116, 156, 196, 236, 276].map((x) => (
          <path key={x} d={`M ${x} 36 V 208`} opacity="0.3" />
        ))}
      </g>

      <path
        d="M 36 186 L 296 158 L 296 66 Q 226 118 36 186 Z"
        fill="url(#spend-hatch)"
        opacity="0.65"
      />

      <path d="M 36 186 Q 170 128 296 66" stroke={C.line} strokeWidth="1.2" strokeDasharray="3 4" />
      <path d="M 36 186 Q 180 176 296 158" stroke={C.accent} strokeWidth="1.8" />

      {[
        [80, 181],
        [150, 176],
        [220, 168],
        [286, 159],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="2" fill={C.accent} />
      ))}

      <path d="M 220 168 V 121" stroke={C.ink} strokeWidth="0.7" strokeDasharray="1 4" />
      <circle cx="220" cy="121" r="2" fill={C.ink} />
      <text x="228" y="118" style={faint}>
        40% LOWER
      </text>

      <g style={micro}>
        <text x="238" y="152">
          SIGNAL
        </text>
        <text x="236" y="58" style={{ ...faint, fill: '#6f6a64' }}>
          TYPICAL STACK
        </text>
      </g>

      <g style={faint}>
        <text x="36" y="224">
          AGENT RUNS / DAY
        </text>
        <text x="18" y="48" transform="rotate(-90 18 48)">
          $ / MONTH
        </text>
      </g>
    </svg>
  )
}

export function SpendPill() {
  return (
    <div className="flex items-center gap-2 border border-rule bg-[#fbfaf7] px-3 py-2">
      <span className="size-[4px] bg-orange" />
      <span className="micro text-ink-soft">40% lower token spend</span>
    </div>
  )
}

export function IsolationGrid() {
  return (
    <svg viewBox="0 0 320 240" {...svgProps}>
      <g stroke={C.soft} strokeWidth="0.7" strokeDasharray="2 5">
        {[54, 94, 134, 174, 214, 254].map((x) => (
          <path key={x} d={`M ${x} 26 V 214`} opacity="0.4" />
        ))}
        {[50, 90, 130, 170, 210].map((y) => (
          <path key={y} d={`M 26 ${y} H 294`} opacity="0.4" />
        ))}
      </g>

      {[0, 1, 2].map((row) =>
        [0, 1, 2].map((col) => {
          const x = 58 + col * 70
          const y = 48 + row * 58
          const hot = row === 1 && col === 1
          return (
            <g key={`${row}-${col}`}>
              <rect
                x={x}
                y={y}
                width="52"
                height="40"
                fill={hot ? '#fff0e7' : '#f8f4ed'}
                stroke={hot ? C.accent : C.line}
                strokeWidth={hot ? 1.3 : 0.8}
              />
              <path
                d={`M ${x} ${y + 8} H ${x + 44} L ${x + 52} ${y}`}
                stroke={hot ? C.accent : C.soft}
                strokeWidth="0.8"
              />
              <circle cx={x + 9} cy={y + 17} r="1.7" fill={hot ? C.accent : C.line} />
              <path d={`M ${x + 16} ${y + 17} H ${x + 42}`} stroke={C.soft} strokeWidth="0.8" />
              <path d={`M ${x + 9} ${y + 26} H ${x + 38}`} stroke={C.soft} strokeWidth="0.8" />
              {hot && (
                <text
                  x={x + 9}
                  y={y + 35}
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 6.5,
                    fill: C.accent,
                    letterSpacing: '0.08em',
                  }}
                >
                  RUNNING
                </text>
              )}
            </g>
          )
        }),
      )}

      <g style={faint}>
        <text x="26" y="228">
          ONE MICROVM / ONE RUN
        </text>
        <text x="214" y="38">
          40 ms COLD START
        </text>
      </g>
    </svg>
  )
}

export function ClarityBoard({ art }: { art: ReactNode[] }) {
  const labels = ['COST', 'COMPLIANCE', 'PERFORMANCE', 'CAPACITY']
  return (
    <div className="border border-rule bg-[#fbf8f3]">
      <div className="flex items-center justify-between border-b border-rule px-3 py-2">
        <span className="micro text-ink-mute">Org-wide clarity</span>
        <span className="micro flex items-center gap-2 text-ink-mute">
          <span className="size-[4px] bg-orange live-dot" />
          Live
        </span>
      </div>
      <div className="grid grid-cols-2 gap-px bg-rule">
        {art.map((node, i) => (
          <div key={labels[i]} className="bg-[#f8f5ef] p-2.5">
            <div className="micro mb-1.5 flex items-center justify-between text-ink-mute">
              <span>{labels[i]}</span>
              <span>{String(i + 1).padStart(2, '0')}</span>
            </div>
            <div className="aspect-[4/3]">{node}</div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-rule px-3 py-2">
        <span className="micro text-ink-mute">12,408,224 runs</span>
        <span className="micro text-ink-mute">One plane</span>
      </div>
    </div>
  )
}
