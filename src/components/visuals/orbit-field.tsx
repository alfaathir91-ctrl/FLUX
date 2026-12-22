"use client";

import { drawOrbits, type Ring } from "@/lib/draw-orbits";
import { type Frame, useCanvas } from "@/lib/use-canvas";

const rings: Ring[] = [
  { radius: 0.62, speed: 5, size: 5, phase: 0.15 },
  { radius: 0.8, speed: -3.2, size: 8, phase: 0.6 },
  { radius: 1, speed: 2, size: 4, phase: 0.35 },
  { radius: 1, speed: 2, size: 6.5, phase: 0.85 },
];

const layer = (side: "back" | "front") =>
  function draw({ ctx, width, height, time, pointer }: Frame) {
    const lean = pointer.active * (pointer.y / height - 0.5);
    drawOrbits(ctx, {
      x: width / 2,
      y: height / 2,
      radius: Math.min(width * 0.49, height * 0.62),
      time,
      rings,
      open: 0.36 + lean * 0.16,
      roll: -0.38 + pointer.active * (pointer.x / width - 0.5) * 0.2,
      side,
    });
  };

const drawBack = layer("back");
const drawFront = layer("front");

/** Bodies that orbit whatever is placed inside, passing behind it and in front of it. */
export function OrbitField({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const back = useCanvas(drawBack, 5);
  const front = useCanvas(drawFront, 5);
  return (
    <div className={`relative ${className}`} aria-hidden="true">
      <canvas ref={back} className="absolute inset-0 size-full" />
      {children}
      <canvas ref={front} className="pointer-events-none absolute inset-0 size-full" />
    </div>
  );
}
