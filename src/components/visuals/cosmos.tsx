"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { drawOrbits, type Ring } from "@/lib/draw-orbits";
import { type Frame, useCanvas } from "@/lib/use-canvas";

/** A repeatable stand-in for Math.random, so the sky is the same on every visit. */
const noise = (n: number) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};

const stars = Array.from({ length: 340 }, (_, i) => ({
  x: noise(i + 1),
  y: noise(i + 1000),
  depth: 0.15 + noise(i + 2000) ** 2.4 * 0.85,
  twinkle: noise(i + 3000) * Math.PI * 2,
}));

const rings: Ring[] = [
  { radius: 0.42, speed: 1.5, size: 3, phase: 0.1 },
  { radius: 0.66, speed: -0.8, size: 4.5, phase: 0.55 },
  { radius: 1, speed: 0.45, size: 6, phase: 0.8 },
];

/** Shared by the frames: how fast the visitor is moving through the sky. */
const flight = { scroll: 0, speed: 0, jumpAt: -Infinity };

const JUMP = 1.3;

function draw({ ctx, width, height, time, pointer }: Frame) {
  const scroll = window.scrollY;
  flight.speed += (scroll - flight.scroll - flight.speed) * 0.12;
  flight.scroll = scroll;
  const sinceJump = (performance.now() - flight.jumpAt) / 1000;
  const jump = sinceJump < JUMP ? Math.sin((1 - sinceJump / JUMP) ** 2 * Math.PI) ** 2 : 0;
  const lookX = pointer.active * (pointer.x / width - 0.5);
  const lookY = pointer.active * (pointer.y / height - 0.5);

  drawOrbits(ctx, {
    x: width * 0.84 - lookX * 40,
    y: height * 0.42 - lookY * 40 - ((scroll * 0.05) % height) * 0.4,
    radius: Math.max(width, height) * 0.58,
    time,
    rings,
    alpha: 0.5,
  });

  const count = Math.min(stars.length, Math.round((width * height) / 3600));
  ctx.lineCap = "round";
  for (let i = 0; i < count; i++) {
    const { depth, twinkle } = stars[i];
    const drift = stars[i].x * width + time * depth * 2.2 - lookX * depth * 60;
    const fall = stars[i].y * height - scroll * depth * 0.22 - lookY * depth * 60;
    const x = ((drift % width) + width) % width;
    const y = ((fall % height) + height) % height;
    const glow = 0.25 + depth * 0.6 + 0.18 * Math.sin(time * (0.7 + depth) + twinkle);
    const streak = Math.max(-90, Math.min(90, flight.speed * depth * 1.1));
    const outX = (x - width / 2) * jump * depth * 0.55;
    const outY = (y - height / 2) * jump * depth * 0.55;
    ctx.strokeStyle = `rgba(222,229,238,${Math.max(0, Math.min(1, glow))})`;
    ctx.lineWidth = 0.5 + depth * 1.5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + outX + 0.01, y + outY + streak);
    ctx.stroke();
  }

  // Every eleven seconds or so, one falls.
  const cycle = Math.floor(time / 11);
  const t = (time - cycle * 11) / 1.1;
  if (t < 1) {
    const x = (0.15 + noise(cycle + 40) * 0.7) * width + t * 320;
    const y = noise(cycle + 80) * height * 0.45 + t * 130;
    const tail = ctx.createLinearGradient(x, y, x - 170, y - 69);
    tail.addColorStop(0, `rgba(255,255,255,${Math.sin(t * Math.PI)})`);
    tail.addColorStop(1, "rgba(255,255,255,0)");
    ctx.strokeStyle = tail;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 170, y - 69);
    ctx.stroke();
  }
}

/** The sky behind every page. It streaks while scrolling and jumps to light speed between pages. */
export function Cosmos() {
  const ref = useCanvas(draw, 3);
  const pathname = usePathname();

  useEffect(() => {
    flight.jumpAt = performance.now();
    flight.scroll = window.scrollY;
    flight.speed = 0;
  }, [pathname]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_82%_30%,rgb(120_135_155/0.13),transparent),radial-gradient(50%_45%_at_8%_85%,rgb(140_150_170/0.09),transparent)]" />
      <canvas ref={ref} className="absolute inset-0 size-full" />
    </div>
  );
}
