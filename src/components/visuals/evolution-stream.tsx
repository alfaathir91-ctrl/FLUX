"use client";

import { evolutionColor, fillMark, traceLoops } from "@/lib/draw-mark";
import { evolve } from "@/lib/mark";
import { type Frame, useCanvas } from "@/lib/use-canvas";

const COUNT = 58;
const SPEED = 0.012;

const cubic = (a: number, b: number, c: number, d: number, t: number) => {
  const u = 1 - t;
  return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
};

/** Loose outlines are born on the left, travel along a curve and settle into the FLUX mark. */
function draw({ ctx, width, height, time, pointer }: Frame) {
  const wide = width > 700;
  const size = wide ? Math.min(width / 1440, height / 760) * 1.32 : width / 480;
  // The path as fractions of the canvas: start, two handles, resting place.
  const path = wide
    ? { x: [-0.12, 0.3, 0.42, 0.775], y: [1.04, 1.1, 0.42, 0.56] }
    : { x: [-0.2, 0.35, 0.3, 0.63], y: [0.95, 1.05, 0.35, 0.5] };
  const bendX = pointer.active * (pointer.x / width - 0.5) * width * 0.12;
  const bendY = pointer.active * (pointer.y / height - 0.5) * height * 0.32;
  const phase = (time * SPEED * COUNT) % 1;

  ctx.lineJoin = "round";
  for (let i = 0; i < COUNT; i++) {
    const age = (i + phase) / COUNT;
    const along = 1 - (1 - age) ** 1.7;
    const shape = age ** 1.35;
    const bend = Math.sin(along * Math.PI);
    const x = cubic(path.x[0], path.x[1], path.x[2], path.x[3], along) * width + bendX * bend;
    const y = cubic(path.y[0], path.y[1], path.y[2], path.y[3], along) * height + bendY * bend;
    const scale = size * (0.62 + 0.38 * along);
    const turn = (1 - along) ** 1.4 * -1.5;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(turn);
    ctx.scale(scale, scale);
    traceLoops(ctx, evolve(shape, time * 0.5 + age * 7));
    ctx.lineWidth = 1 / scale;
    ctx.strokeStyle = evolutionColor(age, Math.min(1, age * 7) * (0.28 + age * 0.42));
    ctx.stroke();
    ctx.restore();
  }

  ctx.save();
  ctx.translate(path.x[3] * width, path.y[3] * height);
  ctx.scale(size, size);
  fillMark(ctx);
  ctx.restore();
}

export function EvolutionStream({ className }: { className?: string }) {
  const ref = useCanvas(draw, 6);
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
