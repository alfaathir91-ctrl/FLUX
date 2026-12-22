"use client";

import { useEffect, useRef } from "react";

export type Pointer = { x: number; y: number; active: number };
export type Frame = {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  /** Seconds of visible animation so far. */
  time: number;
  /** Eased pointer position in canvas pixels. active fades between 0 and 1. */
  pointer: Pointer;
};

/**
 * Runs a draw function on a crisp, resizing canvas. It pauses while the canvas
 * is off screen or the tab is hidden, and draws one still frame when the
 * visitor prefers reduced motion. draw must be defined outside the component.
 */
export function useCanvas(draw: (frame: Frame) => void, stillTime = 4) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer: Pointer = { x: 0, y: 0, active: 0 };
    const goal = { x: 0, y: 0, active: 0 };
    let width = 0;
    let height = 0;
    let time = 0;
    let last = 0;
    let request = 0;
    let visible = false;

    const render = () => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);
      draw({ ctx, width, height, time: reduced.matches ? stillTime : time, pointer });
    };

    const tick = (now: number) => {
      const delta = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      time += delta;
      const follow = 1 - Math.exp(-delta * 5);
      pointer.x += (goal.x - pointer.x) * follow;
      pointer.y += (goal.y - pointer.y) * follow;
      pointer.active += (goal.active - pointer.active) * follow;
      render();
      request = requestAnimationFrame(tick);
    };

    const update = () => {
      cancelAnimationFrame(request);
      last = 0;
      if (reduced.matches) render();
      else if (visible) request = requestAnimationFrame(tick);
    };

    const resize = new ResizeObserver(([entry]) => {
      width = entry.contentRect.width;
      height = entry.contentRect.height;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      render();
    });

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });

    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch" || !visible) return;
      const box = canvas.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      const inside = x >= 0 && y >= 0 && x <= box.width && y <= box.height;
      if (inside && goal.active === 0 && pointer.active < 0.05) {
        pointer.x = x;
        pointer.y = y;
      }
      if (inside) {
        goal.x = x;
        goal.y = y;
      }
      goal.active = inside ? 1 : 0;
    };

    resize.observe(canvas);
    intersection.observe(canvas);
    window.addEventListener("pointermove", move, { passive: true });
    reduced.addEventListener("change", update);

    return () => {
      cancelAnimationFrame(request);
      resize.disconnect();
      intersection.disconnect();
      window.removeEventListener("pointermove", move);
      reduced.removeEventListener("change", update);
    };
  }, [draw, stillTime]);

  return ref;
}
