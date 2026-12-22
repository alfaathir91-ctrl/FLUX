"use client";

import * as m from "motion/react-m";
import type { ReactNode } from "react";

type Props = { children: ReactNode; className?: string; delay?: number };

/** Brings content into focus once, the first time it scrolls into view. */
export function Reveal({ children, className, delay = 0 }: Props) {
  return (
    <m.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 32, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 0.8, 0.24, 1] }}
    >
      {children}
    </m.div>
  );
}
