"use client";

import { useMotionValue, useReducedMotion, useSpring } from "motion/react";
import * as m from "motion/react-m";
import type { PointerEvent, ReactNode } from "react";

const spring = { stiffness: 220, damping: 16, mass: 0.5 };

/** Gives its content a little gravity: it leans towards a nearby pointer. */
export function Magnetic({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const x = useSpring(useMotionValue(0), spring);
  const y = useSpring(useMotionValue(0), spring);

  const pull = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType === "touch") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left - box.width / 2) * 0.28);
    y.set((event.clientY - box.top - box.height / 2) * 0.4);
  };
  const release = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <m.div className="inline-block" style={{ x, y }} onPointerMove={pull} onPointerLeave={release}>
      {children}
    </m.div>
  );
}
