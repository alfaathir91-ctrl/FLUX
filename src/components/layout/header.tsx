"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { navigation, site } from "@/data/site";
import { NavLink } from "./nav-link";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // While the menu is open, the page behind it can't scroll or take focus.
  useEffect(() => {
    if (!open) return;
    const page = document.getElementById("page");
    const wide = window.matchMedia("(min-width: 48rem)");
    const close = () => setOpen(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      toggle.current?.focus();
    };
    page?.setAttribute("inert", "");
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", close);
    return () => {
      page?.removeAttribute("inert");
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        open
          ? "border-line bg-space"
          : scrolled
            ? "border-line bg-space/75 backdrop-blur-xl"
            : "border-transparent bg-transparent"
      }`}
    >
      <div className="shell flex h-18 items-center justify-between">
        <Link href="/" onClick={() => setOpen(false)} aria-label={`${site.name} home`} className="py-3">
          <Logo className="h-7 w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-1">
            {navigation.map(({ label, href }) => (
              <li key={href}>
                <NavLink
                  href={href}
                  className="relative block px-4 py-3 text-[0.9375rem] text-silver transition-colors hover:text-chrome aria-[current]:font-medium aria-[current]:text-chrome"
                >
                  {label}
                  <span className="absolute inset-x-4 bottom-1.5 h-[3px] origin-left scale-x-0 rounded-[3px_0] bg-[linear-gradient(90deg,var(--color-gray),white)] transition-transform duration-500 ease-flow group-hover:scale-x-50 group-aria-[current]:scale-x-100" />
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={toggle}
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="-mr-3 grid size-12 cursor-pointer place-items-center md:hidden"
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            aria-label="Main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto bg-space md:hidden"
          >
            <ul className="shell flex flex-col pt-6">
              {navigation.map(({ label, href }, i) => (
                <m.li
                  key={href}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.45, ease: [0.22, 0.8, 0.24, 1] }}
                >
                  <NavLink
                    href={href}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-4 py-3 text-title font-medium text-gray aria-[current]:text-chrome"
                  >
                    {label}
                    <span className="hidden h-3 w-8 rounded-[0.75rem_1px] bg-[linear-gradient(90deg,var(--color-gray),white)] group-aria-[current]:block" />
                  </NavLink>
                </m.li>
              ))}
            </ul>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
