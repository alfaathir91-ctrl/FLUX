import { useId } from "react";
import { bladePaths, markGradients, MARK_HEIGHT, MARK_WIDTH } from "@/lib/mark";

/** The F, L, U and X, positioned after the mark. */
const wordmarkPaths = [
  "M360.7 194V88.5C360.7 62.5 380.8 43.2 405 43.2H509.5V77.2H411C402 77.2 398 81.5 398 90.5V104.2H499.5V137.4H398V194Z",
  "M529.9 43.2H568.7V150C568.7 157 572 160.2 579 160.2H663.3V194H568C552.3 194 529.9 184 529.9 154.5Z",
  "M679.4 43.2H717.7V126.5C717.7 152.2 737.2 162.8 759 162.8C780.8 162.8 800.6 152.2 800.6 126.5V43.2H838.7V128.5C838.7 138.8 835.4 196.5 759 196.5C682.6 196.5 679.4 138.8 679.4 128.5Z",
  "M850.8 43.2H896L936 90.2L976 43.2H1020.5L959.7 116.5L1020.5 194H977L935 143.2L890.5 194H844.6L911.3 116.5Z",
];

function MarkShapes({ mono }: { mono?: boolean }) {
  const id = useId();
  return (
    <>
      {!mono && (
        <defs>
          {markGradients.map(({ stops, ...line }, i) => (
            <linearGradient key={i} id={`${id}-${i}`} gradientUnits="userSpaceOnUse" {...line}>
              <stop stopColor={stops[0]} />
              <stop offset="0.5" stopColor={stops[1]} />
              <stop offset="1" stopColor={stops[2]} />
            </linearGradient>
          ))}
        </defs>
      )}
      {bladePaths.map((d, i) => (
        <path key={i} d={d} fill={mono ? "currentColor" : `url(#${id}-${i})`} />
      ))}
    </>
  );
}

type Props = { className?: string; mono?: boolean };

export function Mark({ className, mono }: Props) {
  return (
    <svg viewBox={`0 0 ${MARK_WIDTH} ${MARK_HEIGHT}`} className={className} aria-hidden="true">
      <MarkShapes mono={mono} />
    </svg>
  );
}

/** Mark and wordmark together. The wordmark takes the current text colour. */
export function Logo({ className, mono }: Props) {
  return (
    <svg viewBox={`0 0 1020.5 ${MARK_HEIGHT}`} className={className} aria-hidden="true">
      <MarkShapes mono={mono} />
      <g fill="currentColor">
        {wordmarkPaths.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  );
}
