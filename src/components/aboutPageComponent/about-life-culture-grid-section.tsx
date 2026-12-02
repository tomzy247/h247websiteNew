"use client";

import { HaulFadeUp } from "@/components/haul-fade-up";

const culturePillars = [
  {
    tag: "Flexibility",
    heading: "Work where you work best.",
    body: "Our hybrid model gives you the flexibility to do your best work without being tied to a desk. We trust our people to deliver and give them the space to do it on their own terms.",
  },
  {
    tag: "Collaboration",
    heading: "A team that moves together.",
    body: "Collaboration is baked into how we operate. Across departments, cities and time zones, we share ideas freely, solve problems together, and celebrate each other's progress. No silos, ever.",
  },
  {
    tag: "Wellness",
    heading: "People who thrive here are whole people.",
    body: "We take wellness seriously. Whether it's mental health days, team wellness activities or simply creating a culture where balance is respected — we invest in our people beyond work.",
  },
  {
    tag: "Growth",
    heading: "Growth is not optional. It's expected.",
    body: "Learning is built into the Haul247 experience — from on-the-job challenges that stretch your thinking to structured development programmes. We create an environment where ambition is nurtured and careers genuinely advance.",
  },
] as const;

function pillarCellClasses(index: number) {
  const isLeftColumn = index % 2 === 0;
  const isTopRow = index < 2;

  return [
    "border-dashed border-slate-300/80 px-8 py-12 md:px-12 md:py-14 lg:px-16 lg:py-16",
    index < culturePillars.length - 1 ? "border-b" : "",
    isTopRow ? "md:border-b" : "",
    isLeftColumn ? "md:border-r" : "",
  ]
    .filter(Boolean)
    .join(" ");
}

export function AboutLifeCultureGridSection() {
  return (
    <section
      className="bg-[#E9F7FF] text-slate-900"
      aria-label="Life at Haul247 culture pillars"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {culturePillars.map((pillar, index) => (
            <HaulFadeUp
              as="article"
              key={pillar.tag}
              delayStep={([1, 2, 3, 4] as const)[index]}
              className={pillarCellClasses(index)}
            >
              <span className="inline-block rounded-sm border border-[#A9C2D0] bg-[#E6F7FF] px-10 py-1 text-[16px] font-medium text-[#1C4863]">
                {pillar.tag}
              </span>
              <h3 className="mt-6 text-[18px] font-medium leading-tight text-[#1C4863] md:text-[28px] md:leading-[1.2]">
                {pillar.heading}
              </h3>
              <p className="mt-4 max-w-xl text-[16px] font-light leading-relaxed text-[#54646D] md:text-[15px]">
                {pillar.body}
              </p>
            </HaulFadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
