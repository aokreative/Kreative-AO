import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/seo";
// Fonts are self-hosted via Fontsource: no request to Google at runtime,
// which is faster for LCP and keeps visitor data off a third party.
import "@fontsource-variable/archivo/wdth.css";
import { SiteHeader } from "@/components/site-header";
import { Intro, INTRO_GATE } from "@/components/intro";
import { Assistant } from "@/components/assistant";
import { Cursor } from "@/components/cursor";
import { BackdropTone } from "@/components/backdrop-tone";
import { SiteFooter } from "@/components/site-footer";
import { QuietFireworks } from "@/components/new-year/quiet-fireworks";
import { FORCED, NEW_YEAR_GATE } from "@/components/new-year/season";
import { CookieConsent } from "@/components/ui/cookie-consent";
import { SvgFilters } from "@/components/ui/svg-filters";
import { SITE } from "@/lib/site";
import "./globals.css";

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE.url}/#organization`,
  name: SITE.name,
  legalName: "ANDO KREATIVE LTD",
  url: SITE.url,
  logo: `${SITE.url}/brand/logo.png`,
  image: `${SITE.url}/brand/logo.png`,
  description:
    "Digital marketing, branding and business automation agency in Nairobi, serving Kenya, the UAE and beyond.",
  email: SITE.email,
  telephone: "+254182297245",
  address: {
    "@type": "PostalAddress",
    streetAddress: "The Piano, Westlands",
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
  areaServed: [
    { "@type": "Country", name: "Kenya" },
    { "@type": "Country", name: "United Arab Emirates" },
  ],
  hasMap: SITE.maps,
  sameAs: [
    SITE.socials.instagram,
    SITE.socials.tiktok,
    SITE.socials.linkedin,
    SITE.maps,
    "https://www.goodfirms.co/company/a-o-kreative",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `Digital Marketing & Automation Agency in Nairobi | ${SITE.name}`,
    template: `%s · ${SITE.name}`,
  },
  description:
    "Nairobi agency for digital marketing, branding and business automation. We build websites, AI systems and POS, then bring you customers. Kenya, UAE & beyond.",
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_KE",
    url: "/",
    images: [OG_IMAGE],
    title: `Digital Marketing & Automation Agency in Nairobi | ${SITE.name}`,
    description:
      "Nairobi agency for digital marketing, branding and business automation. We build websites, AI systems and POS, then bring you customers. Kenya, UAE & beyond.",
  },
  twitter: { card: "summary_large_image", images: [OG_IMAGE.url] },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_GATE + ";" + NEW_YEAR_GATE }} />
      </head>
      <body className="flex min-h-screen flex-col bg-bg text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-midnight focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Intro />
        <div aria-hidden className="ambient" />
        <QuietFireworks forced={FORCED} />
        <BackdropTone />
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <Assistant />
        <CookieConsent />
        <Cursor />
        <SvgFilters />
        <script
          type="application/ld+json"
          // Rendered on the server so crawlers see it without running JS.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(ORGANIZATION_SCHEMA).replace(/</g, "\\u003c"),
          }}
        />
        {/* Vercel Web Analytics: cookie-free page views, sent to /_vercel/insights. */}
        <Analytics />
      </body>
    </html>
  );
}
