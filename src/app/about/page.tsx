import type { Metadata } from "next";
import {
  AboutCoreValuesSection,
  AboutJoinTeamSection,
  AboutLifeAtHaul247Section,
  AboutLifeCultureGridSection,
  AboutOperationalPhilosophySection,
  AboutOperationalScaleSection,
  AboutOurStorySection,
  AboutPageHero,
  AboutSuperTeamSection,
  AboutVisionMissionSection
} from "@/components/aboutPageComponent";

export const metadata: Metadata = {
  title: "About Us — Our Story, Team & Mission",
  description:
    "Founded by three operators with 14+ years of shared experience, Haul247 is building reliable, transparent logistics infrastructure across Africa. Meet the team.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Haul247 — Our Story, Team & Mission",
    description:
      "Founded by three operators with 14+ years of shared experience, Haul247 is building reliable, transparent logistics infrastructure across Africa.",
    url: "/about",
    images: [{ url: "/images/hu02.jpg", width: 1200, height: 630, alt: "Haul247 team and operations" }],
  },
};

export default function AboutPage() {
  return (
    <main>
      <AboutPageHero />
      <AboutOurStorySection />
      <AboutVisionMissionSection />
      <AboutCoreValuesSection />
      <AboutLifeAtHaul247Section />
      <AboutLifeCultureGridSection />
      <AboutJoinTeamSection />
      <AboutOperationalScaleSection />
      {/* <AboutSuperTeamSection /> */}
      <AboutOperationalPhilosophySection />
    </main>
  );
}
