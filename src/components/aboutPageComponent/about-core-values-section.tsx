"use client";

import { HaulFadeUp } from "@/components/haul-fade-up";

const coreValues = [
  {
    number: "01",
    title: "Entrepreneurial",
    description:
      "We think boldly, move fast, and build solutions that push the boundaries of what's possible in African logistics."
  },
  {
    number: "02",
    title: "Excellence",
    description:
      "We hold ourselves to the highest standards in everything we do — from the technology we build to the service we deliver."
  },
  {
    number: "03",
    title: "Ethical",
    description:
      "We operate with integrity, transparency, and fairness — with our customers, partners, and each other."
  },
  {
    number: "04",
    title: "Efficiency",
    description:
      "We are relentless about removing friction from the logistics process, optimizing every step so trade flows faster."
  },
  {
    number: "05",
    title: "Reliability",
    description:
      "Our customers and partners can count on us — we show up, follow through, and deliver on our commitments."
  }
] as const;

function CoreValueCard({
  value,
  className,
  delayStep
}: {
  value: (typeof coreValues)[number];
  className?: string;
  delayStep: 1 | 2 | 3 | 4 | 5;
}) {
  return (
    <HaulFadeUp
      as="article"
      delayStep={delayStep}
      className={[
        "flex h-full flex-col rounded-sm bg-[#091822] px-6 py-8 md:px-8 md:py-10",
        className
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <p className="text-4xl font-bold leading-none text-[#E9F2F7] md:text-[52px]">
        {value.number}
      </p>
      <h3 className="mt-6 text-xl font-semibold text-[#136FA8] md:text-[18px]">
        {value.title}
      </h3>
      <p className="mt-4 text-sm font-normal leading-relaxed text-white md:text-[15px]">
        {value.description}
      </p>
    </HaulFadeUp>
  );
}

export function AboutCoreValuesSection() {
  const topRow = coreValues.slice(0, 3);
  const bottomRow = coreValues.slice(3);

  return (
    <section
      className="bg-[#F5F7F9] py-14 text-slate-900 md:py-20"
      aria-labelledby="core-values-heading"
    >
      <div className="mx-auto w-full max-w-7xl px-6">
        <HaulFadeUp as="div" className="max-w-3xl">
        <div className="flex items-center gap-3">
          <span className="h-[2px] w-[23px] bg-[#F2AF75]" aria-hidden />
          <p className="text-sm text-[#1C4863] font-medium">Core Values</p>
        </div>
          {/* <div className="flex items-center gap-3">
            <span className="h-0.5 w-8 bg-haul-peach" aria-hidden />
            <p className="text-sm uppercase tracking-wide text-slate-500">Core Values</p>
          </div> */}
          <h2
            id="core-values-heading"
            className="mt-4 text-3xl font-medium leading-tight text-haul-primary-heading md:text-[45px] md:leading-[1.1]"
          >
            The principles that <br /> shape everything we do.
          </h2>
          <p className="mt-5 text-base font-light leading-relaxed text-[#1C4863] md:text-[15px]">
            Our values aren&apos;t posters on a wall. They&apos;re the standards we hold
            ourselves to in every decision, product, and partnership.
          </p>
        </HaulFadeUp>

        <div className="mt-10 grid grid-cols-1 gap-5 md:mt-14 md:grid-cols-6 md:gap-6">
          {topRow.map((value, index) => (
            <CoreValueCard
              key={value.number}
              value={value}
              delayStep={([1, 2, 3] as const)[index]}
              className="md:col-span-2"
            />
          ))}
          {bottomRow.map((value, index) => (
            <CoreValueCard
              key={value.number}
              value={value}
              delayStep={([4, 5] as const)[index]}
              className="md:col-span-3"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
