export type Point = [number, number]

const lerp = (a: Point, b: Point, t: number): Point => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
]

const quadAt = (a: Point, b: Point, c: Point, t: number): Point => {
  const u = 1 - t
  return [
    u * u * a[0] + 2 * u * t * b[0] + t * t * c[0],
    u * u * a[1] + 2 * u * t * b[1] + t * t * c[1],
  ]
}

/** Sample a quadratic curve from t0 to t1, endpoints included. */
const sample = (
  a: Point,
  b: Point,
  c: Point,
  t0: number,
  t1: number,
  steps = 7,
): Point[] => {
  const out: Point[] = []
  for (let i = 0; i <= steps; i += 1) {
    out.push(quadAt(a, b, c, t0 + ((t1 - t0) * i) / steps))
  }
  return out
}

const fmt = (p: Point) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`

const polygon = (points: Point[]) =>
  `M ${points.map(fmt).join(' L ')} Z`

type Diamond = {
  T: Point
  R: Point
  B: Point
  L: Point
  pT1: Point
  pT2: Point
  pR1: Point
  pR2: Point
  pB1: Point
  pB2: Point
  pL1: Point
  pL2: Point
}

function diamond(cx: number, cy: number, a: number, b: number, k: number): Diamond {
  const T: Point = [cx, cy - b]
  const R: Point = [cx + a, cy]
  const B: Point = [cx, cy + b]
  const L: Point = [cx - a, cy]

  return {
    T,
    R,
    B,
    L,
    pT1: lerp(T, L, k),
    pT2: lerp(T, R, k),
    pR1: lerp(R, T, k),
    pR2: lerp(R, B, k),
    pB1: lerp(B, R, k),
    pB2: lerp(B, L, k),
    pL1: lerp(L, B, k),
    pL2: lerp(L, T, k),
  }
}

/** A softly rounded diamond, used for the isometric plates. */
export function diamondPath(
  cx: number,
  cy: number,
  a: number,
  b: number,
  k = 0.16,
) {
  const g = diamond(cx, cy, a, b, k)

  return [
    `M ${fmt(g.pT1)}`,
    `Q ${fmt(g.T)} ${fmt(g.pT2)}`,
    `L ${fmt(g.pR1)}`,
    `Q ${fmt(g.R)} ${fmt(g.pR2)}`,
    `L ${fmt(g.pB1)}`,
    `Q ${fmt(g.B)} ${fmt(g.pB2)}`,
    `L ${fmt(g.pL1)}`,
    `Q ${fmt(g.L)} ${fmt(g.pL2)}`,
    'Z',
  ].join(' ')
}

/**
 * An extruded rounded-diamond plate: a top face plus the two visible
 * side faces, each as a closed path. The sides are sampled from the
 * same curves as the top so the silhouette stays perfectly aligned.
 */
export function plateGeometry(
  cx: number,
  cy: number,
  a: number,
  b: number,
  k: number,
  depth: number,
) {
  const g = diamond(cx, cy, a, b, k)

  // L → bottom → B
  const lowerLeft: Point[] = [
    ...sample(g.pL1, g.L, g.pL2, 0.5, 0),
    g.pB2,
    ...sample(g.pB1, g.B, g.pB2, 1, 0.5),
  ]

  // B → bottom → R
  const lowerRight: Point[] = [
    ...sample(g.pB1, g.B, g.pB2, 0.5, 0),
    g.pR2,
    ...sample(g.pR1, g.R, g.pR2, 1, 0.5),
  ]

  const extruded = (points: Point[]) => [
    ...points,
    ...points
      .slice()
      .reverse()
      .map(([x, y]): Point => [x, y + depth]),
  ]

  return {
    top: diamondPath(cx, cy, a, b, k),
    left: polygon(extruded(lowerLeft)),
    right: polygon(extruded(lowerRight)),
    cx,
    cy,
  }
}
