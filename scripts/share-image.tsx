import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "../src/data/site";
import { bladePaths, evolve, markGradients, pointsToPath } from "../src/lib/mark";

const size = { width: 1200, height: 630 };

/** The picture shown when a link to the site is shared. */
export async function shareImage() {
  const [font, logo] = await Promise.all([
    readFile(join(process.cwd(), "node_modules/geist/dist/fonts/geist-sans/Geist-Medium.ttf")),
    readFile(join(process.cwd(), "public/brand/flux-logo-silver.svg"), "base64"),
  ]);
  const steps = 34;
  const outlines = Array.from({ length: steps }, (_, i) => {
    const t = i / (steps - 1);
    const scale = 1.05 + t * 0.5;
    return {
      t,
      transform: `translate(${640 + 290 * (1 - (1 - t) ** 1.7)} ${640 - 350 * t ** 0.8}) rotate(${(1 - t) * -70}) scale(${scale})`,
      paths: evolve(t ** 1.35, t * 7).map(pointsToPath),
    };
  });

  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", background: "#05070B", color: "#F1F4F7" }}>
      <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", top: 0, left: 0 }}>
        {outlines.map(({ t, transform, paths }) => (
          <g key={t} transform={transform} fill="none" stroke={t > 0.5 ? "#D3D9E0" : "#7B8694"} strokeOpacity={0.2 + t * 0.5}>
            {paths.map((d, i) => (
              <path key={i} d={d} strokeWidth={0.8} />
            ))}
          </g>
        ))}
        <defs>
          {markGradients.map(({ stops, ...line }, i) => (
            <linearGradient key={i} id={`blade-${i}`} gradientUnits="userSpaceOnUse" {...line}>
              {stops.map((color, s) => (
                <stop key={color} offset={s / 2} stopColor={color} />
              ))}
            </linearGradient>
          ))}
        </defs>
        <g transform="translate(930 290) scale(1.55) translate(-153 -113.25)">
          {bladePaths.map((d, i) => (
            <path key={d} d={d} fill={`url(#blade-${i})`} />
          ))}
        </g>
      </svg>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72 }}>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={`data:image/svg+xml;base64,${logo}`} width={252} height={56} />
        <div style={{ display: "flex", width: 620, fontSize: 104, lineHeight: 0.96, letterSpacing: "-0.05em" }}>
          {site.tagline}
        </div>
      </div>
    </div>,
    { ...size, fonts: [{ name: "Geist", data: font, weight: 500 }] },
  );
}
