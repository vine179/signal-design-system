import type { ReactNode } from 'react'
import {
  Asterisk,
  RespondIcon,
  RetrieveIcon,
  ToolCallIcon,
  VerifyIcon,
} from './Icons'
import { Swarm } from './Swarm'

const V_LINES = [209, 314, 435, 567, 648]
const H_LINES = [68, 135, 203, 270]
const DIAGONALS = [
  [209, 0, 267, 68],
  [435, 68, 484, 135],
  [567, 135, 648, 203],
]

const ROUTE =
  'M 315 42 C 268 58 206 74 148 102 C 236 121 324 133 409 164 C 498 150 560 112 620 90 C 660 120 692 152 720 198'

const steps = [
  { label: 'Retrieve', value: '2.31s', tone: 'ink' as const },
  { label: 'Router', value: '$ 0.34', tone: 'orange' as const },
  { label: 'Tool call', value: '2.778s', tone: 'orange' as const },
  { label: 'Verify', value: '1.39s', tone: 'ink' as const },
  { label: 'Respond', value: '2.288s', tone: 'ink' as const },
]

function Node({
  icon,
  label,
  left,
  top,
  orange,
}: {
  icon: ReactNode
  label: string
  left: string
  top: string
  orange?: boolean
}) {
  return (
    <div
      className="node-label absolute"
      style={{ left, top, color: orange ? '#ff4d00' : undefined }}
    >
      {icon}
      {label}
    </div>
  )
}

export function Pipeline() {
  return (
    <section id="how" className="row border-t border-rule">
      <div className="rail" aria-hidden="true" />

      <div className="col relative overflow-hidden">
        {/* desktop diagram */}
        <div
          className="relative hidden w-full md:block"
          style={{ aspectRatio: '790 / 318' }}
        >
          <div className="absolute inset-0 text-ink-mute">
            <svg
              viewBox="0 0 790 318"
              className="absolute inset-0 size-full"
              fill="none"
              aria-hidden="true"
              preserveAspectRatio="none"
            >
              <g stroke="#e3ded5" strokeWidth="1" vectorEffect="non-scaling-stroke">
                {V_LINES.map((x) => (
                  <line key={`v${x}`} x1={x} y1="0" x2={x} y2="318" />
                ))}
                {H_LINES.map((y) => (
                  <line key={`h${y}`} x1="0" y1={y} x2="790" y2={y} />
                ))}
                {DIAGONALS.map(([x1, y1, x2, y2], i) => (
                  <line
                    key={`d${i}`}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="#cfc9bf"
                  />
                ))}
              </g>

              <path
                id="signal-route"
                d={ROUTE}
                stroke="rgba(255,77,0,0.28)"
                strokeWidth="1"
                strokeDasharray="2 6"
                vectorEffect="non-scaling-stroke"
              />

              <rect width="5" height="5" fill="#ff4d00" opacity="0.9">
                <animateMotion dur="11s" repeatCount="indefinite" path={ROUTE} />
                <animate
                  attributeName="opacity"
                  values="0;0.9;0.9;0"
                  dur="11s"
                  repeatCount="indefinite"
                />
              </rect>
            </svg>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-[1%] top-[45%]">
            <Swarm />
          </div>

          {/* ROUTER block */}
          <div
            className="hatch absolute border-y border-orange/25"
            style={{ left: '6.5%', top: '19.5%', width: '24.6%', height: '25.2%' }}
          >
            <div className="node-label absolute left-[36%] top-[30%]">
              <Asterisk size={12} className="text-orange" />
              Router
            </div>
            <span className="price absolute left-[11%] top-[66%]">$ 0.34</span>
          </div>

          {/* TOOL CALL block */}
          <div
            className="hatch absolute border-y border-orange/25"
            style={{ left: '41.8%', top: '43.4%', width: '20%', height: '16.4%' }}
          >
            <div className="node-label absolute left-[48%] top-[26%]">
              <ToolCallIcon size={11} className="text-orange" />
              Tool call
            </div>
            <span className="price absolute left-[23%] top-[70%]">2.778</span>
          </div>

          <Node
            icon={<RetrieveIcon size={13} />}
            label="Retrieve"
            left="36.9%"
            top="8.6%"
          />
          <span className="price absolute left-[32.2%] top-[15.5%]">2.31</span>

          <Node
            icon={<VerifyIcon size={13} />}
            label="Verify"
            left="74.6%"
            top="25%"
          />
          <span className="price absolute left-[68.2%] top-[33.5%]">1.39</span>

          <Node
            icon={<RespondIcon size={13} />}
            label="Respond"
            left="87.4%"
            top="60%"
          />
          <span className="price absolute left-[77.7%] top-[75.5%]">2.288</span>

          <span className="runs absolute top-[7%] right-[1%]">Runs 12,408,224</span>
        </div>

        {/* mobile flow */}
        <div className="md:hidden">
          <div className="flex items-center justify-between px-3 pt-3">
            <span className="micro text-ink-soft">Agent run</span>
            <span className="runs">Runs 12,408,224</span>
          </div>
          <ol className="mt-2 px-3 pb-6">
            {steps.map((step, i) => (
              <li
                key={step.label}
                className="relative flex items-center gap-3 border-l border-rule py-3 pl-5 last:border-transparent"
              >
                <span
                  className={`absolute -left-[3px] top-1/2 size-[5px] -translate-y-1/2 ${
                    step.tone === 'orange' ? 'bg-orange' : 'bg-ink/25'
                  }`}
                />
                <span className="micro w-4 text-ink-mute">
                  0{i + 1}
                </span>
                <span className="node-label flex-1">{step.label}</span>
                <span className="price">{step.value}</span>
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
