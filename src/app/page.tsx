import type { Metadata } from "next";
import {
  BusinessCarousel,
  ClientTestimonials,
  GetInTouch,
  HomeHero,
  IntegratedOperationalSystems,
  OurBusinesses,
  PartnerAssets,
  TrustedClient
} from "@/components/homeComponent";
import { HaulFadeUp } from "@/components/haul-fade-up";

export const metadata: Metadata = {
  title: "Africa's Leading Logistics & Haulage Platform",
  description:
    "Haul247 delivers structured haulage, warehouse management, and port logistics across Africa. 3310+ trucks, 70+ warehouses. Get started today.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Haul247 — Africa's Leading Logistics & Haulage Platform",
    description:
      "Haul247 delivers structured haulage, warehouse management, and port logistics across Africa. 3310+ trucks, 70+ warehouses.",
    url: "/",
  },
};

export default function Home() {
  return (
    <main>
      {/* Hero: keep internal behavior; add page-level fade-up wrapper */}
      <HaulFadeUp as="div">
        <HomeHero />
      </HaulFadeUp>

      {/* Sections with own internal whileInView — no outer wrapper to avoid double-fade */}
      <OurBusinesses />

      {/* BusinessCarousel: ScrollTrigger measures layout — no ScrollFadeInView (parent transform breaks pin/scrub) */}
      <BusinessCarousel />

      <IntegratedOperationalSystems />
      <PartnerAssets />

      {/* TrustedClient has no internal whileInView — wrapper provides entrance */}
      <HaulFadeUp as="div" delayStep={1}>
        <TrustedClient />
      </HaulFadeUp>

      <ClientTestimonials />

      <GetInTouch />
    </main>
  );
}
