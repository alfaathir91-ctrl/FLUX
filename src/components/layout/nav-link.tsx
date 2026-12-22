"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
};

/** A navigation link that knows whether it points at the current section. */
export function NavLink({ href, children, className = "", onClick }: Props) {
  const pathname = usePathname();
  const section = href !== "/" && pathname.startsWith(`${href}/`);
  const current = pathname === href ? "page" : section ? "true" : undefined;
  return (
    <Link href={href} onClick={onClick} aria-current={current} className={`group ${className}`}>
      {children}
    </Link>
  );
}
