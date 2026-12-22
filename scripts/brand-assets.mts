/**
 * Writes the logo files in public/brand and the browser icons in src/app.
 * Run it again with `npm run brand` after changing src/lib/mark.ts or the logo.
 */
import { mkdir, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import sharp from "sharp";
import { Logo, Mark } from "../src/components/brand/logo";
import { markGradients } from "../src/lib/mark";
import { shareImage } from "./share-image";

const INK = "#111820";
const SPACE = "#05070B";
const CHROME = "#F1F4F7";

/** The colours of the original logo, kept for use outside the site. */
const TEAL = ["#03A085", "#19C2A1", "#4FF3C1", "#016A5F", "#088F7A", "#3EE4B8"];
const xmlns = 'xmlns="http://www.w3.org/2000/svg"';

const markup = (component: typeof Logo, color: string, mono = false) =>
  renderToStaticMarkup(createElement(component, { mono }))
    .replace("<svg", `<svg ${xmlns} color="${color}"`)
    .replace(' aria-hidden="true"', "")
    .replace(/[«»_]/g, "");

/** The mark on a square tile. share is how much of the width the mark fills. */
function tile(size: number, share: number, radius: number, background: string) {
  const width = size * share;
  const height = (width * 226.5) / 306;
  const mark = markup(Mark, CHROME).replace(
    "<svg",
    `<svg x="${(size - width) / 2}" y="${(size - height) / 2}" width="${width}" height="${height}"`,
  );
  return `<svg ${xmlns} viewBox="0 0 ${size} ${size}" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${radius}" fill="${background}"/>${mark}</svg>`;
}

const png = (svg: string, size: number) =>
  sharp(Buffer.from(svg), { density: 300 }).resize(size, size).png().toBuffer();

/** Swaps the silver gradient of a drawing for the original teal. */
function inTeal(svg: string) {
  const silver = markGradients.flatMap(({ stops }) => stops);
  return silver.reduce((text, color, i) => text.replace(color, TEAL[i]), svg);
}

/** An .ico file is a small directory followed by PNG images. */
function ico(images: { size: number; data: Buffer }[]) {
  const header = Buffer.alloc(6 + images.length * 16);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, data }, i) => {
    const at = 6 + i * 16;
    header.writeUInt8(size, at);
    header.writeUInt8(size, at + 1);
    header.writeUInt16LE(1, at + 4);
    header.writeUInt16LE(32, at + 6);
    header.writeUInt32LE(data.length, at + 8);
    header.writeUInt32LE(offset, at + 12);
    offset += data.length;
  });
  return Buffer.concat([header, ...images.map((image) => image.data)]);
}

await mkdir("public/brand", { recursive: true });

const icon = tile(64, 0.78, 14, SPACE);
const social = tile(1024, 0.56, 0, SPACE);

await Promise.all([
  writeFile("public/brand/flux-logo-silver.svg", markup(Logo, CHROME)),
  writeFile("public/brand/flux-logo-teal.svg", inTeal(markup(Logo, INK))),
  writeFile("public/brand/flux-logo-mono.svg", markup(Logo, INK, true)),
  writeFile("public/brand/flux-mark-silver.svg", markup(Mark, CHROME)),
  writeFile("public/brand/flux-social.png", await png(social, 1024)),
  writeFile("public/brand/icon-192.png", await png(social, 192)),
  writeFile("public/brand/icon-512.png", await png(social, 512)),
  writeFile("src/app/icon.svg", icon),
  writeFile("src/app/apple-icon.png", await png(tile(180, 0.64, 0, SPACE), 180)),
  writeFile(
    "src/app/favicon.ico",
    ico(await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await png(icon, size) })))),
  ),
]);

// Uses flux-logo-silver.svg, so it has to come after the files above.
const share = await shareImage();
await writeFile("src/app/opengraph-image.png", Buffer.from(await share.arrayBuffer()));

console.log("Brand files written.");
