import Link from "next/link";
import type { ReactNode } from "react";
import { Magnetic } from "./magnetic";

const styles = {
  primary: "bg-[linear-gradient(110deg,#c3cad3,#ffffff_45%,#a9b2be)] text-space hover:shadow-[0_0_2.5rem_rgb(226_233_240/0.35)]",
  secondary: "border border-gray/45 bg-space/60 text-chrome backdrop-blur-sm hover:border-chrome",
} as const;

type Props = {
  href: string;
  variant?: keyof typeof styles;
  children: ReactNode;
};

/** A link that looks like a button. Use it for the main action of a section. */
export function ButtonLink({ href, variant = "primary", children }: Props) {
  const classes = `glint blade-[1.125rem] hover:blade-[0.5rem] inline-flex min-h-12 items-center justify-center px-6 font-medium transition-[box-shadow,border-color,border-radius] duration-300 ease-flow ${styles[variant]}`;
  return (
    <Magnetic>
      {href.startsWith("/") || href.startsWith("#") ? (
        <Link href={href} className={classes}>
          {children}
        </Link>
      ) : (
        <a href={href} className={classes}>
          {children}
        </a>
      )}
    </Magnetic>
  );
}
