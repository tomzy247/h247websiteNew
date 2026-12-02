import type { Metadata } from "next";
import {
  ApplicationProcess,
  CareerPageHero,
  CareerRoleListings,
} from "@/components/careersPage";
import { HaulFadeUp } from "@/components/haul-fade-up";
import { AboutOperationalPhilosophySection } from "@/components/aboutPageComponent";
import { fetchCareerDepartments } from "@/lib/careers/api";
import { CAREERS_APPLY_EMAIL } from "@/lib/careers/mailto";

export const metadata: Metadata = {
  title: "Careers — Build Your Career with Haul247",
  description:
    "Join Haul247 and build your career with a team transforming logistics across Africa. Explore technology and operations roles and apply today.",
  alternates: { canonical: "/careers" },
  openGraph: {
    title: "Careers at Haul247 — Build Your Career with Us",
    description:
      "Explore open technology and operations roles at Haul247 and join a team building reliable logistics infrastructure across Africa.",
    url: "/careers",
    images: [
      {
        url: "/careers/hero-team2.png",
        width: 1200,
        height: 630,
        alt: "Haul247 team in the office",
      },
    ],
  },
};

export const dynamic = "force-dynamic";

export default async function CareersPage() {
  let departments: Awaited<ReturnType<typeof fetchCareerDepartments>> = [];

  try {
    departments = await fetchCareerDepartments();
  } catch {
    departments = [];
  }

  return (
    <main>
      <CareerPageHero />
      <ApplicationProcess />
      <div id="open-roles" className="scroll-mt-24 bg-white pt-10">
        <CareerRoleListings departments={departments} />
      </div>

      <HaulFadeUp as="div" delayStep={3}>
        <div className="border-t border-[#D3DAE0] bg-white px-[16px] lg:px-[96px] pt-5 pb-[50px] lg:pb-[100px] text-[#1C4863]">
        If the available roles don&apos;t apply to you and you still want us to have
        your credentials for future listings in our employment pool, please send
        us a mail at{" "}
          <a
            href={`mailto:${CAREERS_APPLY_EMAIL}`}
            className="font-semibold text-haul-primary-heading underline underline-offset-2 transition hover:opacity-80"
          >
            {CAREERS_APPLY_EMAIL}
          </a>{" "}
          and we&apos;d reach as the opportunity
        present itself
        </div>
      </HaulFadeUp>

      <HaulFadeUp as="div" delayStep={3}>
        <AboutOperationalPhilosophySection />
      </HaulFadeUp>
    </main>
  );
}
