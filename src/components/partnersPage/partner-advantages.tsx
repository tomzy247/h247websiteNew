import { HaulFadeUp } from "@/components/haul-fade-up";

const advantages = [
  {
    title: "Consistent Demand",
    body: "Access to enterprise clients with structured logistics requirements, reducing idle time and uncertainty.",
    dark: true
  },
  {
    title: "Operational Oversight",
    body: "Defined processes, real-time visibility, and performance monitoring support professional execution.",
    dark: false
  },
  {
    title: "Standards & Accountability",
    body: "Clear service standards ensure assets operate within controlled parameters that protect long-term value.",
    dark: false
  },
  {
    title: "Stability Over Speculation",
    body: "We prioritize structured utilization and sustainable operations - not short-term volume spikes.",
    dark: true
  }
];

export function PartnerAdvantages() {
  return (
    <section className="bg-white py-10 md:py-12">
      <div className="mx-auto w-full max-w-7xl px-6">
        <HaulFadeUp as="h2" className="text-4xl font-medium text-haul-navy md:text-[45px]">
          Partner Advantages
        </HaulFadeUp>
        <HaulFadeUp as="div" delayStep={1} className="mt-6 h-px w-full max-w-[380px] bg-slate-300" />
        <HaulFadeUp
          as="p"
          delayStep={2}
          className="mt-6 text-2xl font-light text-slate-600 md:text-[25px]"
        >
          Why Partners Operate With Us
        </HaulFadeUp>

        <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-8">
          {advantages.map((item, index) => (
            <HaulFadeUp
              as="article"
              key={item.title}
              delayStep={([1, 2, 3, 4] as const)[index]}
              className={`p-8 md:p-10 ${
                item.dark ? "bg-[#1B3B52] text-white" : "bg-[#F0F0F0] text-[#1C4863]"
              }`}
            >
              <h3
                className={`text-3xl font-medium md:text-[25px] ${
                  item.dark ? "text-white" : "text-[#1C4863]"
                }`}
              >
                {item.title}
              </h3>
              <p
                className={`mt-6 text-xl font-light leading-relaxed md:text-[25px] md:leading-[1.4] ${
                  item.dark ? "text-slate-100" : "text-slate-600"
                }`}
              >
                {item.body}
              </p>
            </HaulFadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
