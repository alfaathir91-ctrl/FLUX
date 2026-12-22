import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { navigation, site } from "@/data/site";

export function Footer() {
  return (
    <footer className="relative border-t border-line bg-space">
      <div className="shell grid gap-14 py-16 md:grid-cols-[1fr_auto] md:py-20">
        <div>
          <Link href="/" aria-label={`${site.name} home`} className="inline-block">
            <Logo className="h-11 w-auto md:h-14" />
          </Link>
          <p className="mt-6 text-lead text-silver">{site.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-12 gap-y-1 md:grid-cols-1">
            {navigation.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className="inline-block py-2 text-silver transition-colors hover:text-chrome">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="text-sm text-silver md:col-span-2">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}
