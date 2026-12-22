import { bladePaths, MARK_HEIGHT, MARK_WIDTH, markGradients, type Point } from "./mark";

const DIM = [92, 103, 117] as const;
const SILVER = [160, 170, 183] as const;
const WHITE = [246, 248, 251] as const;

/** From dim gray through silver to white, as a shape evolves from 0 to 1. */
export function evolutionColor(t: number, alpha: number) {
  const [from, to, k] = t < 0.6 ? [DIM, SILVER, t / 0.6] : [SILVER, WHITE, (t - 0.6) / 0.4];
  const mix = from.map((v, i) => Math.round(v + (to[i] - v) * k));
  return `rgba(${mix.join(",")},${alpha})`;
}

export function traceLoops(ctx: CanvasRenderingContext2D, loops: readonly (readonly Point[])[]) {
  ctx.beginPath();
  for (const points of loops) {
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
  }
}

/** The finished, filled mark, centred on the current origin. */
export function fillMark(ctx: CanvasRenderingContext2D) {
  ctx.save();
  ctx.translate(-MARK_WIDTH / 2, -MARK_HEIGHT / 2);
  bladePaths.forEach((d, i) => {
    const { x1, y1, x2, y2, stops } = markGradients[i];
    const gradient = ctx.createLinearGradient(x1, y1, x2, y2);
    stops.forEach((color, s) => gradient.addColorStop(s / 2, color));
    ctx.fillStyle = gradient;
    ctx.fill(new Path2D(d));
  });
  ctx.restore();
}
