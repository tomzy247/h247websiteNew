"use client";

import Image from "next/image";
import { HaulFadeUp } from "@/components/haul-fade-up";

export function AboutLifeAtHaul247Section() {
  return (
    <section aria-labelledby="life-at-haul247-heading">
      <div className="bg-white py-14 text-slate-900 md:py-20">
        <div className="mx-auto w-full max-w-7xl px-6">
          <HaulFadeUp as="div" className="max-w-3xl">
          <div className="flex items-center gap-3">
          <span className="h-[2px] w-[23px] bg-[#F2AF75]" aria-hidden />
          <p className="text-sm text-[#1C4863] font-medium">Life at Haul247</p>
        </div>
            
            <h2
              id="life-at-haul247-heading"
              className="mt-4 text-3xl font-medium leading-tight text-haul-primary-heading md:text-[60px] md:leading-[1.1]"
            >
              More than a job.
              <br />
              A movement.
            </h2>
            <p className="mt-5 max-w-2xl text-base font-light leading-relaxed text-[#1C4863] md:text-[15px]">
              Working at Haul247 is a chance to be part of something that&apos;s reshaping
              how Africa moves. Here&apos;s what life here actually looks like.
            </p>
          </HaulFadeUp>
        </div>
      </div>

      <HaulFadeUp as="div" delayStep={1} className="relative w-full">
        <div className="relative mx-auto aspect-[1024/366] w-full max-h-[400px] overflow-hidden md:max-h-none">
          <Image
            src="/images/life-at-haul247-team.png"
            alt="Haul247 team celebrating together at the office"
            fill
            quality={100}
            className="object-cover object-center"
            sizes="100vw"
          />
        </div>
      </HaulFadeUp>

      <div className="bg-[#1C4863] py-14 text-white md:py-6">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 md:grid-cols-2 md:items-center md:gap-14 lg:gap-20">
          <HaulFadeUp as="div" delayStep={2}>
            <span className="inline-block rounded-sm border border-[#9AACB9] px-3 py-1 text-xs font-medium uppercase tracking-wide text-white bg-[#335A72]">
              Community
            </span>
            <h3 className="mt-6 text-3xl font-medium leading-tight text-white md:text-[40px] md:leading-[1.15]">
              We show up <br /> for each other.
            </h3>
            <p className="mt-5 max-w-xl text-base font-light leading-relaxed text-[#EEEEEE] md:text-[15px]">
              From team social gatherings to spontaneous celebrations of wins big and
              small, our engagement culture is built on genuine connections. The people
              here actually enjoy working together — and it shows in everything we
              build.
            </p>
          </HaulFadeUp>

          <HaulFadeUp as="div" delayStep={3} className="w-full">
            <Image
              src="/about/life-culture-card.png"
              alt="100% Team-first mentality — Culture"
              width={609}
              height={307}
              className="h-auto w-full rounded-[24px]"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </HaulFadeUp>
        </div>
      </div>
    </section>
  );
}
