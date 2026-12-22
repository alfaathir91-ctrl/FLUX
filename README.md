# FLUX

The website of FLUX, an independent digital product ecosystem. Built with Next.js, TypeScript, Tailwind CSS, Motion (the current name of Framer Motion), three.js and Lucide icons.

The hero is [Asteroid Belt Planet](https://21st.dev/@kedhareswer/components/asteroid-belt-planet) by Kedhareswer Naidu, from 21st.dev, under the MIT License. Its settings for FLUX, such as light, tilt and speed, are in `src/components/visuals/orbit-hero.tsx`.

## Run it

```
npm install
npm run dev
```

Open http://localhost:3000. Other commands:

| Command | What it does |
| --- | --- |
| `npm run build` | Builds the finished site into `out` |
| `npm run preview` | Builds, then serves the site the way Cloudflare does |
| `npm run lint` | Checks the code style |
| `npm run typecheck` | Checks the types |
| `npm run brand` | Redraws the logo files, icons and share image |

When the site is built on Windows, the browser console of the preview shows a few 404s for `__next...txt` files. They come from how Next.js names its link-preloading files on Windows. Pages and links still work, and builds on Cloudflare run on Linux, where the names are correct.

## Add a product

Add an object to the list in `src/data/products.ts`. It appears on the homepage and the products page, in list order. When the list is empty, both show the empty state.

| Field | Required | Notes |
| --- | --- | --- |
| `slug` | Yes | Lowercase letters, numbers and hyphens. Must be unique. |
| `name` | Yes | |
| `summary` | Yes | One or two sentences for the card |
| `category` | | Any text |
| `status` | | `In development`, `Beta`, `Live` or `Retired`. Edit the options in `src/data/types.ts`. |
| `image` | | `{ src: "/products/file.webp", alt: "What it shows" }`, with the file in `public/products` |
| `url` | | Address of the live product |
| `details` | | List of paragraphs. Filling it in creates a page at `/products/<slug>`. |

A card opens the detail page if there is one, otherwise `url`. Without an image, the card gets a brand drawing that is unique to its slug.

Images are published as they are, so export them at about 2000 pixels wide, as WebP or AVIF.

Experiments work the same way, in `src/data/experiments.ts`.

## Open the contact page

Set `contactEmail` in `src/data/site.ts`. The contact page then shows the address and an email button for each topic. While it is `null`, the page says that the inbox is not open yet.

## Deploy to Cloudflare on every push

`wrangler.jsonc` holds the Cloudflare settings. To connect it once:

1. Push this folder to a GitHub repository.
2. In the Cloudflare dashboard, open Workers & Pages, create an application and import that repository.
3. Name the Worker `flux`, the same as in `wrangler.jsonc`.
4. Set the build command to `npm run build` and the deploy command to `npx wrangler deploy`.
5. Add the build variable `NEXT_PUBLIC_SITE_URL` with the public address, such as the `workers.dev` address or your domain, without a trailing slash. Canonical links, the sitemap and share previews need it.

After that, every push to the main branch builds and publishes the site.

## Where things are

```
src/data         Products, experiments, navigation and contact settings
src/app          Pages, metadata, icons
src/components   brand, layout, catalog (cards and empty states), visuals, ui
src/lib/mark.ts  The logo as geometry. Every visual on the site is drawn from it.
public/brand     Logo files for use elsewhere: silver, the original teal, and one colour
```
