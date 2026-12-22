export type Ring = {
  /** Distance from the centre, as a share of the system's radius. */
  radius: number;
  /** Turns per minute. Negative runs the other way. */
  speed: number;
  /** Size of the body in pixels. */
  size: number;
  /** Where the body starts, from 0 to 1. */
  phase: number;
};

type System = {
  x: number;
  y: number;
  radius: number;
  time: number;
  rings: readonly Ring[];
  /** How far the rings open towards the viewer: 0 is edge-on, 1 is a full circle. */
  open?: number;
  /** Rotation of the whole system, in radians. */
  roll?: number;
  alpha?: number;
  /** Draw only the half behind the centre, only the half in front, or both. */
  side?: "back" | "front" | "both";
};

const TRAIL = 36;

/** Silver bodies on tilted orbits, each pulling a fading trail. */
export function drawOrbits(ctx: CanvasRenderingContext2D, system: System) {
  const { x, y, radius, time, rings, open = 0.34, roll = -0.35, alpha = 1, side = "both" } = system;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(roll);
  for (const ring of rings) {
    const rx = ring.radius * radius;
    const ry = rx * open;
    const [from, to] = side === "back" ? [Math.PI, Math.PI * 2] : side === "front" ? [0, Math.PI] : [0, Math.PI * 2];
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, from, to);
    ctx.lineWidth = 1;
    ctx.strokeStyle = `rgba(171,179,190,${0.2 * alpha})`;
    ctx.stroke();

    const angle = (ring.phase + (time * ring.speed) / 60) * Math.PI * 2;
    const direction = Math.sign(ring.speed) || 1;
    const shown = (a: number) => side === "both" || (Math.sin(a) >= 0 ? "front" : "back") === side;

    ctx.lineCap = "round";
    for (let i = TRAIL; i > 0; i--) {
      const a = angle - direction * i * 0.028;
      if (!shown(a)) continue;
      const b = a + direction * 0.03;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * rx, Math.sin(a) * ry);
      ctx.lineTo(Math.cos(b) * rx, Math.sin(b) * ry);
      ctx.lineWidth = Math.max(0.5, ring.size * 0.7 * (1 - i / TRAIL));
      ctx.strokeStyle = `rgba(226,232,240,${0.55 * alpha * (1 - i / TRAIL) ** 2})`;
      ctx.stroke();
    }

    if (!shown(angle)) continue;
    const near = 1 + 0.35 * Math.sin(angle);
    const size = ring.size * near;
    const bx = Math.cos(angle) * rx;
    const by = Math.sin(angle) * ry;
    const light = ctx.createRadialGradient(bx - size * 0.35, by - size * 0.4, size * 0.1, bx, by, size);
    light.addColorStop(0, `rgba(255,255,255,${alpha})`);
    light.addColorStop(0.5, `rgba(176,185,197,${alpha})`);
    light.addColorStop(1, `rgba(52,61,73,${alpha})`);
    ctx.fillStyle = light;
    ctx.beginPath();
    ctx.arc(bx, by, size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
