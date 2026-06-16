import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MobileActionBar } from "@/components/mobile-action-bar";
import { LocalBusinessJsonLd } from "@/components/json-ld";
import { BIZ } from "@/lib/business";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(BIZ.url),
  title: {
    default: "TEE's Deli & Catering — West Boylston, MA",
    template: "%s · TEE's Deli & Catering",
  },
  description:
    "Catering that makes you look good. Corporate breakfasts & lunches, college team boxed lunches, BBQs and our signature Breakfast Pizza — serving the Greater Worcester area from West Boylston, MA.",
  keywords: [
    "catering West Boylston",
    "Worcester catering",
    "corporate catering",
    "boxed lunches",
    "breakfast pizza",
    "deli West Boylston MA",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BIZ.url,
    siteName: "TEE's Deli & Catering",
    title: "TEE's Deli & Catering — Catering that makes you look good",
    description:
      "Corporate breakfasts & lunches, college team boxed lunches, BBQs and our signature Breakfast Pizza. Serving the Greater Worcester area.",
  },
  twitter: {
    card: "summary_large_image",
    title: "TEE's Deli & Catering — West Boylston, MA",
    description:
      "Catering that makes you look good. Serving offices, college teams and parties across Greater Worcester.",
  },
};

export const viewport: Viewport = {
  themeColor: "#fcfbf7",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${hanken.variable} h-full`}
    >
      <body className="bg-cream text-ink min-h-full flex flex-col bg-grain">
        <LocalBusinessJsonLd />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-ink focus:px-4 focus:py-2 focus:text-cream"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <MobileActionBar />
      </body>
    </html>
  );
}
