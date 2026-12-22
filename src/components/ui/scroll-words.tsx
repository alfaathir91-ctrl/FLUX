"use client";

import { type MotionValue, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useRef } from "react";

/** A statement that lights up word by word as it is scrolled through the screen. */
export function ScrollWords({ children, className }: { children: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.5"] });
  const words = children.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <Word key={i} progress={scrollYProgress} from={i / words.length} to={(i + 1.5) / (words.length + 0.5)}>
          {word}
        </Word>
      ))}
    </p>
  );
}

function Word({ progress, from, to, children }: { progress: MotionValue<number>; from: number; to: number; children: string }) {
  const opacity = useTransform(progress, [from, to], [0.22, 1]);
  return (
    <>
      <m.span data-reveal style={{ opacity }}>
        {children}
      </m.span>{" "}
    </>
  );
}
