import type { ReactNode } from 'react'
import {
  Asterisk,
  RespondIcon,
  RetrieveIcon,
  ToolCallIcon,
  VerifyIcon,
} from './Icons'
import { Swarm } from './Swarm'
import { useReducedMotion } from '../lib/hooks'

const W = 790
const H = 318

type Station = {
  id: string
  label: string
  value: string
  x: number
  y: number
  accent?: boolean
  icon: ReactNode
}

/** One request, five stations. The route is drawn through these exact points. */
const STATIONS: Station[] = [
  {
    id: 'retrieve',
    label: 'Retrieve',
    value: '2.31s',
    x: 108,
    y: 142,
    icon: <RetrieveIcon size={12} />,
  },
  {
    id: 'router',
    label: 'Router',
    value: '$ 0.34',
    x: 252,
    y: 100,
    accent: true,
    icon: <Asterisk size={11} />,
  },
  {
    id: 'tool',
    label: 'Tool call',
    value: '2.778s',
    x: 396,
    y: 164,
    accent: true,
    icon: <ToolCallIcon size={11} />,
  },
  {
    id: 'verify',
    label: 'Verify',
    value: '1.39s',
    x: 540,
    y: 112,
    icon: <VerifyIcon size={12} />,
  },
  {
    id: 'respond',
    label: 'Respond',
    value: '2.288s',
    x: 684,
    y: 178,
    icon: <RespondIcon size={12} />,
  },
]

const RAIL_Y = 80
const COLUMNS = [30, 180, 324, 468, 612, 756]
const ROWS = [RAIL_Y, 133, 186, 239, 292]

const ROUTE_POINTS: [number, number][] = [
  [22, 196],
  ...STATIONS.map((station) => [station.x, station.y] as [number, number]),
  [768, 178],
]

const round = (n: number) => Math.round(n * 100) / 100

/** Catmull-Rom spline converted to cubic beziers, so the trace passes every station. */
function smoothPath(points: [number, number][]) {
  let d = `M ${points[0][0]} ${points[0][1]}`

  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = points[i + 2] ?? p2

    const c1x = p1[0] + (p2[0] - p0[0]) / 6
    const c1y = p1[1] + (p2[1] - p0[1]) / 6
    const c2x = p2[0] - (p3[0] - p1[0]) / 6
    const c2y = p2[1] - (p3[1] - p1[1]) / 6

    d += ` C ${round(c1x)} ${round(c1y)}, ${round(c2x)} ${round(c2y)}, ${p2[0]} ${p2[1]}`
  }

  return d
}

const ROUTE = smoothPath(ROUTE_POINTS)
const pct = (value: number, total: number) => `${(value / total) * 100}%`

export function Pipeline() {
  const reduced = useReducedMotion()

  return (
    <section id="how" className="row border-t border-rule">
      <div className="rail" aria-hidden="true" />

      <div className="col relative overflow-hidden">
        {/* desktop diagram */}
        <div
          className="relative hidden w-full md:block"
          style={{ aspectRatio: `${W} / ${H}` }}
        >
          {/* costly spans: routing and tool calls */}
          {STATIONS.filter((station) => station.accent).map((station) => (
            <div
              key={station.id}
              className="hatch pointer-events-none absolute border-y border-orange/20"
              style={{
                left: pct(station.x - 72, W),
                top: '27%',
                width: pct(144, W),
                height: '57%',
              }}
              aria-hidden="true"
            />
          ))}

          <div className="absolute inset-x-0 bottom-0 top-[50%] opacity-90">
            <Swarm />
          </div>

          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="pointer-events-none absolute inset-0 size-full"
            fill="none"
            aria-hidden="true"
            preserveAspectRatio="none"
          >
            {/* sheet grid */}
            <g stroke="#ece7de" strokeWidth="1" vectorEffect="non-scaling-stroke">
              {COLUMNS.map((x) => (
                <line key={`c${x}`} x1={x} y1="0" x2={x} y2={H} />
              ))}
              {ROWS.map((y) => (
                <line key={`r${y}`} x1="0" y1={y} x2={W} y2={y} />
              ))}
            </g>

            {/* measurement rail + drops to each station */}
            <g stroke="#ded7cc" strokeWidth="1" vectorEffect="non-scaling-stroke">
              <line x1="16" y1={RAIL_Y} x2="774" y2={RAIL_Y} />
              <line x1="16" y1={RAIL_Y - 4} x2="16" y2={RAIL_Y + 4} />
              <line x1="774" y1={RAIL_Y - 4} x2="774" y2={RAIL_Y + 4} />
              {STATIONS.map((station) => (
                <line
                  key={station.id}
                  x1={station.x}
                  y1={RAIL_Y}
                  x2={station.x}
                  y2={station.y - 6}
                />
              ))}
            </g>

            {/* ruler ticks, dense enough to read as an instrument */}
            <g stroke="#e6e0d6" strokeWidth="1" vectorEffect="non-scaling-stroke">
              {Array.from({ length: 30 }, (_, i) => 30 + i * 26).map((x) => (
                <line
                  key={`t${x}`}
                  x1={x}
                  y1={RAIL_Y - (x % 130 === 4 ? 4 : 2)}
                  x2={x}
                  y2={RAIL_Y + (x % 130 === 4 ? 4 : 2)}
                />
              ))}
            </g>

            {/* the route */}
            <path
              d={ROUTE}
              stroke="rgba(255,77,0,0.1)"
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={ROUTE}
              stroke="rgba(255,77,0,0.42)"
              strokeWidth="1"
              strokeDasharray="2 6"
              vectorEffect="non-scaling-stroke"
            />

            {/* exit arrow */}
            <path
              d="M 762 173.5 L 768 178 L 762 182.5"
              stroke="rgba(255,77,0,0.55)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />

            {/* comet tail + travelling highlight */}
            {!reduced && (
              <g>
                <path
                  d={ROUTE}
                  pathLength={1000}
                  stroke="#ff4d00"
                  strokeWidth="2.5"
                  strokeDasharray="128 872"
                  strokeOpacity="0.16"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    values="64;-936"
                    dur="9s"
                    begin="-2.2s"
                    repeatCount="indefinite"
                  />
                </path>
                <path
                  d={ROUTE}
                  pathLength={1000}
                  stroke="#ff4d00"
                  strokeWidth="1.5"
                  strokeDasharray="44 956"
                  strokeOpacity="0.9"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    values="0;-1000"
                    dur="9s"
                    begin="-2.2s"
                    repeatCount="indefinite"
                  />
                </path>
              </g>
            )}

            {/* station markers */}
            {STATIONS.map((station) => (
              <g key={`m${station.id}`}>
                <rect
                  x={station.x - 3.5}
                  y={station.y - 3.5}
                  width="7"
                  height="7"
                  stroke={station.accent ? '#ff4d00' : '#b5ada0'}
                  strokeWidth="0.8"
                  vectorEffect="non-scaling-stroke"
                />
                <rect
                  x={station.x - 1.5}
                  y={station.y - 1.5}
                  width="3"
                  height="3"
                  fill={station.accent ? '#ff4d00' : '#8f887c'}
                />
              </g>
            ))}

            {/* pulse head */}
            {!reduced && (
              <g>
                <animateMotion
                  dur="9s"
                  begin="-2.2s"
                  repeatCount="indefinite"
                  path={ROUTE}
                />
                <circle r="6" fill="#ff4d00" opacity="0.16" />
                <circle r="2.2" fill="#ff4d00" opacity="0.35">
                  <animate
                    attributeName="r"
                    values="2.2;11"
                    dur="2.4s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.45;0"
                    dur="2.4s"
                    repeatCount="indefinite"
                  />
                </circle>
                <circle r="2.2" fill="#ff4d00" />
              </g>
            )}
          </svg>

          {/* top meta */}
          <div className="pointer-events-none absolute inset-x-0 top-[2.4%] flex items-baseline justify-between border-b border-[#e9e3d9] px-[2.2%] pb-[1.4%]">
            <span className="micro flex items-center gap-2 text-ink-mute">
              <span className="live-dot size-[4px] bg-orange" aria-hidden="true" />
              Agent run / trace 4821
            </span>
            <span className="runs tabular-nums">Runs 12,408,224</span>
          </div>

          {/* station labels + timings, aligned on the rail */}
          {STATIONS.map((station) => (
            <div key={`l${station.id}`}>
              <span
                className="node-label pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: pct(station.x, W),
                  top: '11%',
                  color: station.accent ? '#ff4d00' : undefined,
                }}
              >
                {station.icon}
                {station.label}
              </span>
              <span
                className="price pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 tabular-nums"
                style={{ left: pct(station.x, W), top: '19.5%' }}
              >
                {station.value}
              </span>
            </div>
          ))}
        </div>

        {/* mobile flow */}
        <div className="md:hidden">
          <div className="flex items-center justify-between px-3 pt-3">
            <span className="micro text-ink-soft">Agent run / trace 4821</span>
            <span className="runs tabular-nums">Runs 12,408,224</span>
          </div>
          <ol className="mt-2 px-3 pb-6">
            {STATIONS.map((station, i) => (
              <li
                key={station.id}
                className="relative flex items-center gap-3 border-l border-rule py-3 pl-5 last:border-transparent"
              >
                <span
                  className={`absolute -left-[3px] top-1/2 size-[5px] -translate-y-1/2 ${
                    station.accent ? 'bg-orange' : 'bg-ink/25'
                  }`}
                />
                <span className="micro w-4 text-ink-mute">
                  0{i + 1}
                </span>
                <span className="node-label flex-1">{station.label}</span>
                <span className="price">{station.value}</span>
              </li>
            ))}
          </ol>
          <div className="h-16 overflow-hidden border-t border-rule">
            <Swarm />
          </div>
        </div>
      </div>

      <div className="rail" aria-hidden="true" />
    </section>
  )
}
