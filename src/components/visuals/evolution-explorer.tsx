"use client";

import { animate, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Mark } from "@/components/brand/logo";
import { OrbitField } from "@/components/visuals/orbit-field";
import { evolve, MARK_HEIGHT, MARK_WIDTH, pointsToPath } from "@/lib/mark";

const stages = [
  { sentence: "Ideas evolve into solutions.", position: 0 },
  { sentence: "Solutions evolve into products.", position: 0.5 },
  { sentence: "Products create impact.", position: 1 },
] as const;

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** Lets visitors move one shape from a loose idea to the finished mark, and onwards. */
export function EvolutionExplorer() {
  const [value, setValue] = useState(0);
  const running = useRef<{ stop: () => void } | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => () => running.current?.stop(), []);

  const moveTo = (target: number) => {
    running.current?.stop();
    if (reduced) return setValue(target);
    running.current = animate(value, target, { duration: 1.1, ease: [0.4, 0, 0.1, 1], onUpdate: setValue });
  };

  const active = value < 0.3 ? 0 : value < 0.8 ? 1 : 2;
  const shape = clamp(value / 0.72);
  const fill = clamp((value - 0.5) / 0.22);
  const impact = clamp((value - 0.72) / 0.28);
  const loops = evolve(shape, 1.4).map(pointsToPath);

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
      <div className="order-2 lg:order-1">
        <ol className="flex flex-col gap-2">
          {stages.map(({ sentence, position }, i) => (
            <li key={sentence}>
              <button
                type="button"
                onClick={() => moveTo(position)}
                aria-pressed={active === i}
                className={`cursor-pointer py-2 text-left text-heading font-medium transition-colors duration-500 ${
                  active === i ? "text-chrome" : "text-gray/80 hover:text-chrome"
                }`}
              >
                {sentence}
              </button>
            </li>
          ))}
        </ol>
        <label className="mt-10 block max-w-md">
          <span className="text-silver">Drag to evolve the idea</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.005}
            value={value}
            onChange={(event) => {
              running.current?.stop();
              setValue(Number(event.target.value));
            }}
            aria-valuetext={stages[active].sentence}
            className="evolution-range mt-3 block w-full"
            style={{ "--progress": `${value * 100}%` } as React.CSSProperties}
          />
        </label>
      </div>

      <OrbitField className="order-1 aspect-[4/3] lg:order-2">
        <svg viewBox="-260 -195 520 390" className="absolute inset-[12%] size-[76%] overflow-visible">
          {[1, 2, 3, 4, 5, 6, 7].map((ring) => (
            <g
              key={ring}
              transform={`translate(${impact * ring * 9} ${impact * ring * -7}) scale(${1 + impact * ring * 0.055})`}
              opacity={impact * (0.62 - ring * 0.075)}
              fill="none"
              stroke="var(--color-silver)"
            >
              {loops.map((d, i) => (
                <path key={i} d={d} vectorEffect="non-scaling-stroke" />
              ))}
            </g>
          ))}
          {[0.24, 0.16, 0.08].map((lag) => (
            <g key={lag} fill="none" stroke="var(--color-gray)" opacity={(1 - fill) * (0.75 - lag * 2)}>
              {evolve(shape - lag, 1.4 + lag * 6).map((points, i) => (
                <path key={i} d={pointsToPath(points)} />
              ))}
            </g>
          ))}
          <g fill="none" stroke="var(--color-chrome)" strokeWidth={1.75} opacity={1 - fill}>
            {loops.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>
          <svg
            x={-MARK_WIDTH / 2}
            y={-MARK_HEIGHT / 2}
            width={MARK_WIDTH}
            height={MARK_HEIGHT}
            opacity={shape > 0.97 ? fill : 0}
          >
            <Mark />
          </svg>
        </svg>
      </OrbitField>
    </div>
  );
}
