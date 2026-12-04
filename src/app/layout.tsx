import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import { AppToaster } from "@/components/app-toaster";
import { PostHogProvider } from "@/components/posthog-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SeasonDesignProvider } from "@/components/season/season-design-provider";
import { SeasonWarmAmbience } from "@/components/season/season-warm-ambience";
import { SeasonSubtlePageDecor } from "@/components/season/season-subtle-page-decor";
import { SeasonEntryLoader } from "@/components/season/season-entry-loader";
import { WhatsAppFab } from "@/components/whatsapp-fab";
import { ZohoSalesIQ } from "@/components/zoho-salesiq";
import { isSeasonDesignEnabled } from "@/lib/season-design";

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-ibm-plex-sans"
});

const SITE_URL = "https://haul247.co";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1C4863",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: "%s | Haul247",
    default: "Haul247 — Africa's Leading Logistics & Haulage Platform",
  },
  description:
    "Haul247 connects businesses to vetted trucks, managed warehouses, and port operations across Africa. Structured logistics, real-time tracking.",
  keywords: [
    "haulage",
    "logistics",
    "warehousing",
    "truck haulage Nigeria",
    "port operations",
    "supply chain Africa",
    "freight logistics",
    "dedicated assets",
    "Haul247",
    "Lagos logistics",
  ],
  openGraph: {
    siteName: "Haul247",
    locale: "en_NG",
    type: "website",
    images: [
      {
        url: "/images/solHr1.jpg",
        width: 1200,
        height: 630,
        alt: "Haul247 — Africa's Leading Logistics & Haulage Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@haul247",
    creator: "@haul247",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/haul247-logo.png",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Haul247",
  url: SITE_URL,
  logo: `${SITE_URL}/images/whiteLogo.png`,
  description:
    "Haul247 is Africa's leading provider of enabling infrastructure powering the sourcing and distribution of physical goods and commodities.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "4th Floor, 1 Engineering Close",
    addressLocality: "Victoria Island",
    addressRegion: "Lagos",
    postalCode: "101241",
    addressCountry: "NG",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+2349010003247",
    contactType: "customer service",
    email: "service@haul247.co",
    areaServed: "NG",
    availableLanguage: "English",
  },
  sameAs: [
    "https://www.instagram.com/haul247",
    "https://twitter.com/haul247",
    "https://www.facebook.com/haul247",
    "https://www.linkedin.com/company/haul247",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const seasonDesign = isSeasonDesignEnabled();

  return (
    <html
      lang="en"
      className={`${ibmPlexSans.variable}${seasonDesign ? " festive" : ""}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </head>
      <body>
        <SeasonDesignProvider enabled={seasonDesign}>
          <SeasonWarmAmbience />
          <Suspense fallback={null}>
            <PostHogProvider />
          </Suspense>
          <SeasonEntryLoader />
          <AppToaster />
          <SiteHeader />
          <SeasonSubtlePageDecor />
          <div className="relative z-[1]">{children}</div>
          <SiteFooter />
          <WhatsAppFab />
          <ZohoSalesIQ />
        </SeasonDesignProvider>
      </body>
    </html>
  );
}
