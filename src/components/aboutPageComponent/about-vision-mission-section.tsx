"use client";

import { HaulFadeUp } from "@/components/haul-fade-up";

const visionMissionCards = [
  {
    label: "Vision",
    accentClass: "border-[#937254] text-haul-peach bg-[#353532]",
    cardClass: "border-[#604F41] bg-[#1F272A]",
    headline:
      "To revolutionize Africa's logistics by leveraging technology and innovation to drive efficiency, transparency and shared prosperity.",
    body: "We believe logistics infrastructure is the backbone of a thriving African economy. Our vision is to be the platform that makes that possible — at scale, across the continent."
  },
  {
    label: "Mission",
    accentClass: "border-[#929BA1] text-[#FFFFFF] bg-[#253944]",
    cardClass: "border-[#1C4863] bg-[#0D212F]",
    headline: "To improve easy trade in Africa through an efficient logistics process.",
    body: "Every product we build, every partnership we form, and every route we service brings us closer to a future where trade in Africa is frictionless, reliable, and accessible to all."
  }
] as const;

export function AboutVisionMissionSection() {
  return (
    <section
      className="bg-[#0B1622] py-14 text-white md:py-20"
      aria-labelledby="vision-mission-heading"
    >
      <div className="mx-auto w-full max-w-7xl px-6">
        <HaulFadeUp as="div">
        <div className="flex items-center gap-3">
          <span className="h-[2px] w-[23px] bg-[#F2AF75]" aria-hidden />
          <p className="text-sm text-[#F2AF75] font-medium">Vision &amp; Mission</p>
        </div>
          <h2
            id="vision-mission-heading"
            className="mt-4 max-w-3xl text-3xl font-medium leading-tight text-white md:text-[60px] md:leading-[1.1]"
          >
            What drives us, <br /> every single day.
          </h2>
        </HaulFadeUp>

        <div className="mt-10 grid grid-cols-1 gap-6 md:mt-14 md:grid-cols-2 md:gap-8">
          {visionMissionCards.map((card, index) => (
            <HaulFadeUp
              as="article"
              key={card.label}
              delayStep={([1, 2] as const)[index]}
              className={`rounded-sm border px-6 py-8 md:px-8 md:py-10 ${card.cardClass}`}
            >
              <span
                className={`inline-block border px-3 py-1 text-xs font-medium uppercase tracking-wide ${card.accentClass}`}
              >
                {card.label}
              </span>
              <p className="mt-6 text-lg font-medium leading-snug text-white md:text-xl">
                {card.headline}
              </p>
              <p className="mt-5 text-sm font-light leading-relaxed text-slate-300 md:text-[15px]">
                {card.body}
              </p>
            </HaulFadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
