/** Brand-wide settings. Edit this file to change navigation, copy basics and contact details. */

export const site = {
  name: "FLUX",
  tagline: "Ideas are always evolving.",
  statement: "Building digital products that move ideas forward.",
  description:
    "An independent digital product ecosystem building tools, applications, and solutions designed to solve real-world problems.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
} as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Experiments", href: "/experiments" },
  { label: "Contact", href: "/contact" },
] as const;

/**
 * Set this to a real address to open the contact page.
 * While it is null, the page says that the inbox is not open yet.
 */
export const contactEmail: string | null = null;

export const contactTopics = [
  {
    title: "Collaboration",
    description: "You have a problem, a skill or an idea, and want to work on it together.",
    subject: "Collaboration inquiry",
  },
  {
    title: "Business",
    description: "You want to discuss a partnership, licensing or another commercial matter.",
    subject: "Business inquiry",
  },
  {
    title: "Product feedback",
    description: "You have used something from FLUX and can tell us what worked and what didn't.",
    subject: "Product feedback",
  },
] as const;
