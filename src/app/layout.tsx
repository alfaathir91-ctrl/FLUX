import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Cosmos } from "@/components/visuals/cosmos";
import { MotionProvider } from "@/components/ui/motion-provider";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  ...pageMetadata("/", null, site.description),
};

export const viewport: Viewport = { themeColor: "#05070B" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable} data-scroll-behavior="smooth">
      <body>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#content"
          className="fixed top-3 left-3 z-[60] -translate-y-24 bg-chrome px-5 py-3 text-space focus:translate-y-0"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Cosmos />
          <Header />
          <div id="page">
            <main id="content" tabIndex={-1} className="outline-none">
              {children}
            </main>
            <Footer />
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}
