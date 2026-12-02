"use client";

import { HaulFadeUp } from "@/components/haul-fade-up";

export function AboutInsightQuoteSection() {
  return (
    <section className="bg-white py-14 text-slate-900 md:py-16">
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="border-y border-slate-200 py-12 md:py-16 lg:py-20">
          <HaulFadeUp
            as="blockquote"
            className="mx-auto max-w-5xl text-center text-xl font-medium leading-snug text-haul-navy md:text-2xl md:leading-snug lg:text-[35px] lg:leading-tight"
          >
            &ldquo;Logistics is not just about moving goods. Without proper
            coordination between transport, warehousing, and distribution, costs
            rise, visibility is lost, and businesses struggle to operate
            efficiently at scale.&rdquo;
          </HaulFadeUp>
          {/* <HaulFadeUp
            as="p"
            delayStep={1}
            className="mt-6 text-center text-sm font-normal text-slate-500 md:mt-8 md:text-base"
          >
            ~Dame Judith Hackitt
          </HaulFadeUp> */}
        </div>
      </div>
    </section>
  );
}
