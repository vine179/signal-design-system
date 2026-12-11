const K = Math.cos(Math.PI / 6)
const S = 52
const Z = 42
const SIZE = 1.3
const T = 0.52

type Point = [number, number]

const pt = (x: number, y: number, z: number): Point => [
  (x - y) * K * S,
  ((x + y) / 2) * S - z * Z,
]

const poly = (points: Point[]) =>
  points.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ')

const topFace = (z: number) => [
  pt(-SIZE, -SIZE, z),
  pt(SIZE, -SIZE, z),
  pt(SIZE, SIZE, z),
  pt(-SIZE, SIZE, z),
]

const rightFace = (base: number) => [
  pt(SIZE, -SIZE, base),
  pt(SIZE, SIZE, base),
  pt(SIZE, SIZE, base + T),
  pt(SIZE, -SIZE, base + T),
]

const frontFace = (base: number) => [
  pt(-SIZE, SIZE, base),
  pt(SIZE, SIZE, base),
  pt(SIZE, SIZE, base + T),
  pt(-SIZE, SIZE, base + T),
]

/* orange notch on the right-hand face */
const notch = (base: number, y: number, w = 0.34, h = 0.13) => [
  pt(SIZE, y, base + 0.09),
  pt(SIZE, y + w, base + 0.09),
  pt(SIZE, y + w, base + 0.09 + h),
  pt(SIZE, y, base + 0.09 + h),
]

const PATTERN = ['..###..', '.#...#.', '#.....#', '#.....#', '#.....#', '.#...#.', '..###..']

const CELL = 0.15
const START = -(7 * CELL) / 2

const patternCells: Point[][] = []
for (let row = 0; row < PATTERN.length; row += 1) {
  for (let col = 0; col < PATTERN[row].length; col += 1) {
    if (PATTERN[row][col] !== '#') continue
    const x = START + col * CELL
    const y = START + row * CELL
    const inset = 0.012
    patternCells.push([
      pt(x + inset, y + inset, 2.08),
      pt(x + CELL - inset, y + inset, 2.08),
      pt(x + CELL - inset, y + CELL - inset, 2.08),
      pt(x + inset, y + CELL - inset, 2.08),
    ])
  }
}

const base = [0, 0.78, 1.56]

export function ServerStack({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="-140 -178 280 266"
      className={`h-auto w-full ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="slab-top" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#fdfcf9" />
          <stop offset="100%" stopColor="#f6f3ec" />
        </linearGradient>
      </defs>

      {base.map((z, i) => (
        <g key={z}>
          <polygon
            points={poly(frontFace(z))}
            fill={i === 2 ? '#e7e2d8' : '#eae5db'}
            stroke="#cfc9be"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
          <polygon
            points={poly(rightFace(z))}
            fill={i === 2 ? '#f0ece4' : '#f2eee6'}
            stroke="#cfc9be"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
          <polygon
            points={poly(topFace(z + T))}
            fill="url(#slab-top)"
            stroke="#c8c2b7"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />

          {/* vents on the front face */}
          {[-0.62, -0.42, -0.22].map((x) => (
            <line
              key={x}
              x1={pt(x, SIZE, z + 0.13)[0]}
              y1={pt(x, SIZE, z + 0.13)[1]}
              x2={pt(x, SIZE, z + 0.26)[0]}
              y2={pt(x, SIZE, z + 0.26)[1]}
              stroke="#b9b3a7"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
          ))}

          {/* orange status notch */}
          <polygon
            points={poly(notch(z, i === 2 ? 0.5 : 0.34))}
            fill="#ff4d00"
            opacity={i === 0 ? 0.9 : 1}
          />

          {/* small face glyph */}
          {i > 0 && (
            <g stroke="#b8b1a5" strokeWidth="0.9" strokeLinecap="round">
              <path
                d={`M ${pt(0.55, SIZE, z + 0.14)[0]} ${pt(0.55, SIZE, z + 0.14)[1]} h 7 M ${pt(0.55, SIZE, z + 0.14)[0] + 7} ${pt(0.55, SIZE, z + 0.14)[1]} v 7`}
              />
            </g>
          )}
        </g>
      ))}

      {/* rasterised mark on the top slab */}
      <g fill="#ff4d00">
        {patternCells.map((cell, i) => (
          <polygon key={i} points={poly(cell)} />
        ))}
      </g>
    </svg>
  )
}
