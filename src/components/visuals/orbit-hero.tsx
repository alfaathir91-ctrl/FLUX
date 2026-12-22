"use client";

import { type ReactNode, useSyncExternalStore } from "react";
import AsteroidBeltPlanet, { type BeltPlanetParams } from "@/components/ui/asteroid-belt-planet";

const base: Partial<BeltPlanetParams> = {
  ink: "#eef2f7",
  background: "#05070b",
  stipple: "none",
  exposure: 1.12,
  lightAngle: 142,
  lightFront: 0.34,
  speed: 1.6,
  grain: 0.5,
  rocks: 4200,
  dust: 0.85,
};

const wideParams = { ...base, center: [0.7, 0.5] as [number, number], size: 1.12, tilt: 21, roll: 27 };
const narrowParams = { ...base, center: [0.5, 0.74] as [number, number], size: 1.05, rocks: 2600, dust: 0.6 };

const query = "(min-width: 48rem)";
const subscribe = (update: () => void) => {
  const media = window.matchMedia(query);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
};

/**
 * The homepage hero: a silver planet inside a turning belt of rocks. Visitors
 * can grab and throw a rock, and break text that is marked data-shatter.
 */
export function OrbitHero({ children }: { children: ReactNode }) {
  const wide = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => true,
  );
  return (
    <AsteroidBeltPlanet
      height="max(100svh, 44rem)"
      params={wide ? wideParams : narrowParams}
      aria-label="Introduction"
      className="-mt-18 bg-transparent! [&>canvas]:mask-[linear-gradient(to_bottom,black_78%,transparent)]"
    >
      {children}
    </AsteroidBeltPlanet>
  );
}
