"use client";

import * as m from "motion/react-m";

type Props = {
  as?: "h1" | "h2";
  /** Each string is set on its own line on wide screens. */
  children: string;
  className?: string;
  id?: string;
};

/** A chrome heading whose words come into focus one after the other. */
export function Headline({ as: Tag = "h2", children, className = "", id }: Props) {
  const words = children.split(" ");
  if (Tag === "h1") {
    return (
      <h1 id={id} className={className} data-shatter>
        {words.map((word, i) => (
          <span key={i}>
            <span className="arrive inline-block" style={{ animationDelay: `${120 + i * 110}ms` }}>
              <span className="chrome-text inline-block pb-[0.14em] -mb-[0.14em] pr-[0.05em] -mr-[0.05em]">{word}</span>
            </span>{" "}
          </span>
        ))}
      </h1>
    );
  }
  return (
    <m.h2
      id={id}
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.4 }}
      transition={{ staggerChildren: 0.08 }}
    >
      {words.map((word, i) => (
        <span key={i}>
          <m.span
            data-reveal
            className="inline-block"
            variants={{
              hidden: { opacity: 0, y: "0.5em", filter: "blur(12px)" },
              shown: {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                transition: { duration: 0.9, ease: [0.22, 0.8, 0.24, 1] },
              },
            }}
          >
            <span className="chrome-text inline-block pb-[0.14em] -mb-[0.14em] pr-[0.05em] -mr-[0.05em]">{word}</span>
          </m.span>{" "}
        </span>
      ))}
    </m.h2>
  );
}
