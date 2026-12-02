"use client";

import Image from "next/image";
import { HaulFadeUp } from "@/components/haul-fade-up";
import { ScrollMouseIcon } from "@/components/scroll-mouse-icon";

export function AboutPageHero() {
  return (
    <section className="bg-white text-slate-900">
      <div className="mx-auto w-full max-w-7xl px-6 pb-10 pt-14 md:pb-14 md:pt-16">
        <HaulFadeUp
          as="h1"
          className="max-w-5xl text-4xl font-medium leading-tight text-haul-navy md:text-5xl lg:text-[70px] lg:leading-[1.1]"
        >
          Moving Africa <br />
          Forward. Together.
        </HaulFadeUp>
        <HaulFadeUp
          as="p"
          delayStep={1}
          className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 md:mt-6 md:text-[15px] md:leading-relaxed lg:max-w-[55%] text-[#1C4863]"
        >
          We are a technology-driven logistics company on a mission to improve
          trade and transportation across Africa through efficient, transparent,
          and innovative solutions.
        </HaulFadeUp>
      </div>

      <HaulFadeUp as="div" delayStep={2} className="w-full overflow-hidden">
        <div
          className="relative mx-auto w-full max-w-7xl"
          style={{ aspectRatio: "1264 / 518" }}
        >
          <Image
            src="/about-hero.svg"
            alt="Aerial view of haulage and vehicles on a bridge over water"
            fill
            priority
            unoptimized
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="pointer-events-none absolute bottom-6 left-6 text-white md:bottom-10 md:left-10">
            <ScrollMouseIcon className="text-white" />
            <p className="mt-2 text-xs font-light tracking-wide text-white/95 md:text-[12px]">
              Scroll Down to Explore
            </p>
          </div>
        </div>
      </HaulFadeUp>
    </section>
  );
}
