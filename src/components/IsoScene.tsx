import { mulberry32 } from '../lib/rng'

/* ---- isometric projection ---- */
const S = 30
const K = Math.cos(Math.PI / 6)

function terrain(x: number, y: number) {
  const d = x * x + y * y
  return -1.35 * Math.exp(-d / 14) + 0.05 * Math.sin(x * 0.8) * Math.cos(y * 1.05)
}

function project(x: number, y: number, z: number) {
  return {
    sx: (x - y) * K * S,
    sy: ((x + y) / 2) * S - z * S,
  }
}
const at = (x: number, y: number, dz = 0) => project(x, y, terrain(x, y) + dz)

/* ---- geometry builders (returned as single path strings) ---- */

function gridPath(dir: 'x' | 'y') {
  let d = ''
  for (let fixed = -5; fixed <= 5; fixed += 1) {
    let started = false
    for (let t = -5; t <= 5; t += 0.4) {
      const x = dir === 'x' ? t : fixed
      const y = dir === 'x' ? fixed : t
      const { sx, sy } = at(x, y)
      d += `${started ? 'L' : 'M'}${sx.toFixed(1)} ${sy.toFixed(1)}`
      started = true
    }
  }
  return d
}

function edgesPath(cx: number, cy: number, size: number, dash = false) {
  const h = size / 2
  const z0 = terrain(cx, cy)
  const corners = [
    [cx - h, cy - h, z0],
    [cx + h, cy - h, z0],
    [cx + h, cy + h, z0],
    [cx - h, cy + h, z0],
    [cx - h, cy - h, z0 + size],
    [cx + h, cy - h, z0 + size],
    [cx + h, cy + h, z0 + size],
    [cx - h, cy + h, z0 + size],
  ].map(([x, y, z]) => project(x, y, z))

  const edges = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 0],
    [4, 5],
    [5, 6],
    [6, 7],
    [7, 4],
    [0, 4],
    [1, 5],
    [2, 6],
    [3, 7],
  ]

  // Drop the three edges that meet at the hidden back corner so the
  // wireframe reads as a solid cube rather than a hexagram.
  const visible = dash ? [4, 5, 9, 10] : [1, 2, 4, 5, 6, 7, 9, 10, 11]
  return edges
    .filter((_, i) => visible.includes(i))
    .map(([a, b]) => {
      const p1 = corners[a]
      const p2 = corners[b]
      return `M${p1.sx.toFixed(1)} ${p1.sy.toFixed(1)}L${p2.sx.toFixed(1)} ${p2.sy.toFixed(1)}`
    })
    .join('')
}

function solidCube(cx: number, cy: number, size: number) {
  const h = size / 2
  const z0 = terrain(cx, cy)
  const c = [
    [cx - h, cy - h, z0],
    [cx + h, cy - h, z0],
    [cx + h, cy + h, z0],
    [cx - h, cy + h, z0],
    [cx - h, cy - h, z0 + size],
    [cx + h, cy - h, z0 + size],
    [cx + h, cy + h, z0 + size],
    [cx - h, cy + h, z0 + size],
  ].map(([x, y, z]) => project(x, y, z))

  const face = (idx: number[]) =>
    idx.map((i) => `${c[i].sx.toFixed(1)},${c[i].sy.toFixed(1)}`).join(' ')

  const top = project(cx, cy, z0 + size)
  const base = project(cx, cy, z0)
  return {
    top: face([4, 5, 6, 7]),
    left: face([3, 2, 6, 7]),
    right: face([1, 2, 6, 5]),
    centerX: top.sx,
    centerY: top.sy,
    baseX: base.sx,
    baseY: base.sy,
  }
}

/* ---- voxel trails ---- */
function buildTrails() {
  const rnd = mulberry32(4242)
  const specs = [
    { from: [-3.9, -1.4], to: [-1.1, 0.2], n: 13 },
    { from: [3.2, -2.3], to: [0.9, -0.2], n: 12 },
    { from: [-3.1, 2.9], to: [-0.8, 0.9], n: 11 },
    { from: [3.6, 2.2], to: [1.1, 0.7], n: 10 },
  ]

  const cells: string[] = []
  for (const spec of specs) {
    for (let i = 0; i < spec.n; i++) {
      const t = i / (spec.n - 1)
      const x = spec.from[0] + (spec.to[0] - spec.from[0]) * t + (rnd() - 0.5) * 0.45
      const y = spec.from[1] + (spec.to[1] - spec.from[1]) * t + (rnd() - 0.5) * 0.45
      const size = 0.16 + rnd() * 0.14
      cells.push(edgesPath(x, y, size, true))
    }
  }
  return cells.join('')
}

const GRID_X = gridPath('x')
const GRID_Y = gridPath('y')
const TRAILS = buildTrails()

const WIRE_CUBES = [
  { x: -3.9, y: -1.7, s: 1.75 },
  { x: 3.1, y: -2.6, s: 1.5 },
  { x: -4.1, y: 2.5, s: 1.3 },
  { x: 3.8, y: 2.2, s: 1.15 },
]

export function IsoScene({ className = '' }: { className?: string }) {
  const cube = solidCube(0, 0, 1.7)

  return (
    <svg
      viewBox="-250 -190 500 380"
      className={`h-auto w-full ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="iso-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ff4d00" stopOpacity="0.5" />
          <stop offset="55%" stopColor="#ff4d00" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#ff4d00" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="iso-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="iso-fade" cx="50%" cy="50%" r="72%">
          <stop offset="62%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <mask id="iso-mask">
          <rect x="-250" y="-190" width="500" height="380" fill="url(#iso-fade)" />
        </mask>
      </defs>

      {/* terrain grid */}
      <g mask="url(#iso-mask)" stroke="#6d6862" strokeWidth="0.85" strokeDasharray="2 4">
        <path d={GRID_X} opacity="0.75" />
        <path d={GRID_Y} opacity="0.75" />
      </g>

      {/* voxel trails */}
      <g mask="url(#iso-mask)" stroke="#948d84" strokeWidth="0.75" strokeDasharray="2 3">
        <path d={TRAILS} opacity="0.62" />
      </g>

      {/* wireframe landmarks */}
      <g stroke="#a29b91" strokeWidth="0.95" strokeLinejoin="round">
        {WIRE_CUBES.map((c, i) => (
          <g key={i} className={i % 2 ? 'float-slower' : 'float-slow'}>
            <path d={edgesPath(c.x, c.y, c.s)} opacity="0.72" />
          </g>
        ))}
      </g>

      {/* ground shadow */}
      <ellipse
        cx={cube.baseX}
        cy={cube.baseY + 10}
        rx="74"
        ry="20"
        fill="url(#iso-shadow)"
      />

      {/* glow */}
      <ellipse
        cx={cube.centerX}
        cy={cube.centerY + 4}
        rx="118"
        ry="86"
        fill="url(#iso-glow)"
      />

      {/* the live cube */}
      <g className="glow-cube">
        <polygon points={cube.left} fill="#ff4d00" opacity="0.92" />
        <polygon points={cube.right} fill="#c93a00" opacity="0.95" />
        <polygon points={cube.top} fill="#ff6f33" />
        <g stroke="#ffb08a" strokeWidth="0.9" strokeLinejoin="round" opacity="0.75">
          <polygon points={cube.top} fill="none" />
          <polygon points={cube.left} fill="none" />
          <polygon points={cube.right} fill="none" />
        </g>
      </g>

      {/* hovering tick */}
      <g className="float-slower">
        <circle cx={cube.centerX + 58} cy={cube.centerY - 46} r="2" fill="#ff6a26" opacity="0.8" />
        <circle cx={cube.centerX - 64} cy={cube.centerY - 28} r="1.5" fill="#ff6a26" opacity="0.5" />
        <circle cx={cube.centerX + 30} cy={cube.centerY - 74} r="1.2" fill="#ff6a26" opacity="0.4" />
      </g>

    </svg>
  )
}
