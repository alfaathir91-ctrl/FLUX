import Link from "next/link";
import type { ReactNode } from "react";

/** An inline link whose underline redraws itself on hover. */
export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-block bg-[linear-gradient(currentColor,currentColor)] bg-[length:100%_1px] bg-[position:0_100%] bg-no-repeat py-1 font-medium transition-[background-size] duration-500 ease-flow hover:bg-[length:0%_1px] hover:bg-[position:100%_100%]"
    >
      {children}
    </Link>
  );
}
