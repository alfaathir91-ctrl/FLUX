"use client";

import { type Frame, useCanvas } from "@/lib/use-canvas";

/** Magnetic flux, drawn as filings that turn to follow two drifting poles and the pointer. */
function draw({ ctx, width, height, time, pointer }: Frame) {
  const gap = width < 700 ? 24 : 32;
  // On narrow screens the text sits at the bottom, so the poles stay in the upper half.
  const depth = width < 768 ? 0.55 : 1;
  const reach = Math.max(width, height) * 0.3;
  const poles = [
    {
      x: width * (0.68 + 0.1 * Math.sin(time * 0.17)),
      y: height * depth * (0.36 + 0.16 * Math.cos(time * 0.21)),
      charge: 1,
    },
    {
      x: width * (0.9 + 0.07 * Math.cos(time * 0.13)),
      y: height * depth * (0.74 + 0.12 * Math.sin(time * 0.19)),
      charge: -1,
    },
    { x: pointer.x, y: pointer.y, charge: 1.5 * pointer.active },
  ];

  ctx.lineCap = "round";
  ctx.lineWidth = 1.5;
  const offsetX = ((width % gap) + gap) / 2;
  const offsetY = ((height % gap) + gap) / 2;
  for (let y = offsetY - gap; y < height + gap; y += gap) {
    for (let x = offsetX - gap; x < width + gap; x += gap) {
      let fx = 0.12;
      let fy = 0.05;
      let near = 0;
      for (const pole of poles) {
        const dx = x - pole.x;
        const dy = y - pole.y;
        const distance = Math.hypot(dx, dy) + 1;
        const pull = pole.charge / (1 + (distance / (reach * 0.5)) ** 2);
        fx += (dx / distance) * pull;
        fy += (dy / distance) * pull;
        near = Math.max(near, Math.abs(pole.charge) * Math.exp(-((distance / reach) ** 2) * 1.6));
      }
      const strength = Math.min(1, near);
      const half = gap * (0.09 + 0.3 * strength);
      const angle = Math.atan2(fy, fx);
      const cos = Math.cos(angle) * half;
      const sin = Math.sin(angle) * half;
      ctx.strokeStyle = `rgba(${Math.round(110 + 135 * strength)},${Math.round(121 + 127 * strength)},${Math.round(135 + 116 * strength)},${0.2 + 0.7 * strength})`;
      ctx.beginPath();
      ctx.moveTo(x - cos, y - sin);
      ctx.lineTo(x + cos, y + sin);
      ctx.stroke();
    }
  }
}

export function FluxField({ className }: { className?: string }) {
  const ref = useCanvas(draw, 3);
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
