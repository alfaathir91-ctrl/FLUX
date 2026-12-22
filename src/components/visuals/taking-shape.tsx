"use client";

import { evolutionColor, traceLoops } from "@/lib/draw-mark";
import { evolve } from "@/lib/mark";
import { type Frame, useCanvas } from "@/lib/use-canvas";

const COUNT = 26;

/** Nested outlines that keep moving towards the mark without ever settling. */
function draw({ ctx, width, height, time, pointer }: Frame) {
  const size = Math.min(width / 430, height / 380);
  const breath = 0.5 + 0.5 * Math.sin(time * 0.28 - 0.6);
  const leanX = pointer.active * (pointer.x - width / 2) * 0.16;
  const leanY = pointer.active * (pointer.y - height / 2) * 0.16;

  ctx.lineJoin = "round";
  for (let i = 0; i < COUNT; i++) {
    const depth = i / (COUNT - 1);
    const shape = depth * (0.42 + breath * 0.4);
    const scale = size * (1.28 - depth * 0.74);
    ctx.save();
    ctx.translate(width / 2 + leanX * depth, height / 2 + leanY * depth);
    ctx.rotate((1 - depth) * 0.5 * Math.sin(time * 0.12 + 1));
    ctx.scale(scale, scale);
    traceLoops(ctx, evolve(shape, time * 0.7 + depth * 2.4));
    ctx.lineWidth = 1.1 / scale;
    ctx.strokeStyle = evolutionColor(depth * 0.85, 0.3 + depth * 0.5);
    ctx.stroke();
    ctx.restore();
  }
}

export function TakingShape({ className }: { className?: string }) {
  const ref = useCanvas(draw, 5);
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
