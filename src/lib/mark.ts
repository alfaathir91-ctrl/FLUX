/**
 * The FLUX mark as geometry. The logo, the icons and every visual on the site
 * are drawn from these two blades, so they always agree with each other.
 */

export type Point = readonly [x: number, y: number];
type Cubic = readonly [Point, Point, Point];
type Blade = { start: Point; curves: readonly Cubic[] };

export const MARK_WIDTH = 306;
export const MARK_HEIGHT = 226.5;

const lineTo = (from: Point, to: Point): Cubic => [
  [from[0] + (to[0] - from[0]) / 3, from[1] + (to[1] - from[1]) / 3],
  [from[0] + ((to[0] - from[0]) * 2) / 3, from[1] + ((to[1] - from[1]) * 2) / 3],
  to,
];

const upper: Blade = {
  start: [10, 130.5],
  curves: [
    [[32.8, 92.5], [94.3, 0], [160, 0]],
    lineTo([160, 0], [306, 0]),
    [[282.6, 67], [241.5, 77], [220, 77]],
    lineTo([220, 77], [124, 77]),
    [[73, 77], [39, 106], [10, 130.5]],
  ],
};

const lower: Blade = {
  start: [0, 226.5],
  curves: [
    [[-4.5, 223], [49.1, 101], [126, 101]],
    lineTo([126, 101], [253, 101]),
    [[231.5, 127.5], [214.6, 173], [168, 173]],
    lineTo([168, 173], [115, 173]),
    [[101.5, 173], [95.5, 180], [91, 188.5]],
    lineTo([91, 188.5], [76, 214.5]),
    [[71, 222.5], [66, 226.5], [58, 226.5]],
    lineTo([58, 226.5], [0, 226.5]),
  ],
};

export const blades = [upper, lower] as const;

const toPath = ({ start, curves }: Blade) =>
  `M${start.join(" ")}${curves.map((c) => `C${c.map((p) => p.join(" ")).join(" ")}`).join("")}Z`;

export const bladePaths = blades.map(toPath);

/** Evenly spaced points around a blade, clockwise from its lower-left tip. Corners are kept exact. */
function sample({ start, curves }: Blade, count: number): Point[] {
  const dense: Point[] = [start];
  let from = start;
  for (const [a, b, to] of curves) {
    for (let i = 1; i <= 40; i++) {
      const t = i / 40;
      const u = 1 - t;
      const at = (k: 0 | 1) =>
        u * u * u * from[k] + 3 * u * u * t * a[k] + 3 * u * t * t * b[k] + t * t * t * to[k];
      dense.push([at(0), at(1)]);
    }
    from = to;
  }
  const lengths = [0];
  for (let i = 1; i < dense.length; i++) {
    lengths.push(lengths[i - 1] + Math.hypot(dense[i][0] - dense[i - 1][0], dense[i][1] - dense[i - 1][1]));
  }
  const total = lengths[lengths.length - 1];
  const points: Point[] = [];
  let j = 1;
  for (let i = 0; i < count; i++) {
    const target = (total * i) / count;
    while (lengths[j] < target) j++;
    const t = (target - lengths[j - 1]) / (lengths[j] - lengths[j - 1] || 1);
    points.push([
      dense[j - 1][0] + (dense[j][0] - dense[j - 1][0]) * t,
      dense[j - 1][1] + (dense[j][1] - dense[j - 1][1]) * t,
    ]);
  }
  for (const [, , corner] of curves.slice(0, -1)) {
    const gaps = points.map((point) => Math.hypot(point[0] - corner[0], point[1] - corner[1]));
    points[gaps.indexOf(Math.min(...gaps))] = corner;
  }
  return points;
}

const SAMPLES = 96;
const targets = blades.map((blade) => sample(blade, SAMPLES));

/** Two loose, overlapping loops: what the mark looks like while it is still an idea. */
const loops = [
  { x: 172, y: 78, rx: 118, ry: 84, seed: 0 },
  { x: 128, y: 146, rx: 112, ry: 92, seed: 2.1 },
];

const round = (n: number) => Math.round(n * 100) / 100;

/**
 * The mark part-way through its evolution, centred on the origin.
 * progress 0 is a loose idea, 1 is the finished mark. time makes loose shapes drift.
 */
export function evolve(progress: number, time = 0): Point[][] {
  const p = Math.min(1, Math.max(0, progress));
  const eased = p * p * (3 - 2 * p);
  return targets.map((target, b) => {
    const { x, y, rx, ry, seed } = loops[b];
    return target.map(([tx, ty], i) => {
      const angle = Math.PI * 0.86 + (i / SAMPLES) * Math.PI * 2;
      const drift =
        1 +
        0.13 * Math.sin(angle * 2 + time * 0.6 + seed) +
        0.09 * Math.sin(angle * 3 - time * 0.45 + seed * 2) +
        0.04 * Math.sin(angle * 5 + time * 0.8 + seed * 3);
      const lx = x + Math.cos(angle) * rx * drift;
      const ly = y + Math.sin(angle) * ry * drift;
      return [
        round(lx + (tx - lx) * eased - MARK_WIDTH / 2),
        round(ly + (ty - ly) * eased - MARK_HEIGHT / 2),
      ] as const;
    });
  });
}

export const pointsToPath = (points: readonly Point[]) =>
  `M${points.map((p) => p.join(" ")).join("L")}Z`;

/** The gradient of each blade, from its dark tail to its bright tip. */
export const markGradients = [
  { x1: 15, y1: 125, x2: 295, y2: 5, stops: ["#8691A0", "#D3D9E0", "#FFFFFF"] },
  { x1: 10, y1: 215, x2: 245, y2: 105, stops: ["#566170", "#98A3B1", "#E9EDF1"] },
] as const;
