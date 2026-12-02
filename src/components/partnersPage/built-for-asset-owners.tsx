"use client";

import Image from "next/image";
import { HaulFadeUp } from "@/components/haul-fade-up";

export function BuiltForAssetOwners() {
  return (
    <section id="built-for-asset-owners" className="bg-white py-10 md:py-12">
      <div className="mx-auto w-full max-w-7xl px-6">
        <HaulFadeUp as="div" className="inline-block">
          <h2 className="text-4xl font-medium text-[#1C4863] md:text-[45px]">
            Built for Asset Owners
          </h2>
          <div className="mt-4 h-px w-full bg-[#1C4863]" />
        </HaulFadeUp>

        <HaulFadeUp
          as="p"
          delayStep={1}
          className="mt-6 max-w-5xl text-xl font-light leading-relaxed text-[#1C4863] md:text-[25px] md:leading-[1.45]"
        >
          We work with truck owners and warehouse operators who want structured
          utilization and long-term operational stability. Partners are
          integrated into a coordinated system designed for consistent
          deployment, transparent performance tracking, and defined service
          standards.
        </HaulFadeUp>

        <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-8">
          <HaulFadeUp
            as="div"
            delayStep={2}
            className="relative aspect-square w-full overflow-hidden haul-img-zoom"
          >
            <Image
              src="/partners-asset-trucks.png"
              alt="Fleet of trucks in structured logistics operation"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </HaulFadeUp>
          <HaulFadeUp
            as="div"
            delayStep={3}
            className="relative aspect-square w-full overflow-hidden haul-img-zoom"
          >
            <Image
              src="/partners-asset-warehouse.png"
              alt="Warehouse with organized inventory aisles"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </HaulFadeUp>
        </div>
      </div>
    </section>
  );
}
