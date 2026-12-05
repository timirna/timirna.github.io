import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { site } from "@/data/site";

const roboto = localFont({
  src: "../../node_modules/@fontsource-variable/roboto/files/roboto-latin-wght-normal.woff2",
  variable: "--font-roboto",
  weight: "100 900",
  display: "swap",
});

const yeseva = localFont({
  src: "../../node_modules/@fontsource/yeseva-one/files/yeseva-one-latin-400-normal.woff2",
  variable: "--font-yeseva",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `Timir Deb Nath — ${site.role}`, template: `%s — Timir Deb Nath` },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: "Timir Deb Nath",
    title: `Timir Deb Nath — ${site.role}`,
    description: site.description,
    url: site.url,
    images: [{ url: "/og/og.png", width: 1200, height: 630, alt: "Timir Deb Nath — motion designer" }],
  },
  twitter: { card: "summary_large_image", title: `Timir Deb Nath — ${site.role}`, description: site.description, images: ["/og/og.png"] },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#21202e", colorScheme: "dark" };

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  email: `mailto:${site.email}`,
  url: site.url,
  sameAs: site.socials.map((s) => s.href),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${roboto.variable} ${yeseva.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-tomato focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <RevealOnScroll />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      </body>
    </html>
  );
}
