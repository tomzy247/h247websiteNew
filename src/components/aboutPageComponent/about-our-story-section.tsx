"use client";

import Image from "next/image";
import { useState } from "react";
import { HaulFadeUp } from "@/components/haul-fade-up";

const STORY_VIDEO_SRC =
  "https://www.youtube-nocookie.com/embed/H9d0rqYzAIw?rel=0&modestbranding=1";

function PlayIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M8 5.14v13.72L19 12 8 5.14z" />
    </svg>
  );
}

export function AboutOurStorySection() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section
      id="our-impact"
      className="scroll-mt-24 bg-white py-14 text-slate-900 md:py-20"
    >
      <div className="mx-auto w-full max-w-7xl px-6"> 
      <HaulFadeUp as="div">
        <div className="flex items-center gap-3">
          <span className="h-[2px] w-[23px] bg-[#F2AF75]" aria-hidden />
          <p className="text-sm text-[#1C4863]">Our Story</p>
        </div>
        <h2 className="mt-4 mb-[40px] text-3xl font-medium leading-tight text-[#1C4863] md:text-[60px] md:leading-[1.1]">
          Built from lived
          <br />
          experience.
        </h2>
      </HaulFadeUp>
      </div>
      
      <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-2 lg:items-start lg:gap-x-14 lg:gap-y-12">
        <HaulFadeUp as="div">
          <HaulFadeUp
            as="div"
            delayStep={2}
            className="relative mt-[40px] aspect-video w-full overflow-hidden bg-slate-900 rounded-[15px]"
          >
            <iframe
              className="h-full w-full rounded-[15px]"
              src="https://www.youtube-nocookie.com/embed/H9d0rqYzAIw?rel=0&modestbranding=1"
              title="Haul247 story video"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </HaulFadeUp>
          <div className="absolute bottom-[-20px] left-[-20px] rounded-[10px] bg-haul-navy px-4 py-4 text-white border border-[#8DA3B2]">
            <p className="text-xl font-bold leading-none mb-2">2019</p>
            <p className="mt-1 text-xs text-white">Founded in Lagos, Nigeria</p>
          </div>
        </HaulFadeUp>

        <HaulFadeUp as="div" delayStep={1} className="flex flex-col">
          <div className="space-y-6 text-[12px] font-light leading-[2.5] text-slate-600 md:text-[14px]">
            <p>
              Haul247 is an end-to-end logistics technology platform built to
              connect movement, storage, and visibility across the supply chain.
              It was founded by{" "}
              <span className="font-semibold text-haul-primary-heading">
                Sehinde Afolayan, Akindele Phillips, and Tobi Obasa
              </span>{" "}
              — three operators who have known each other for over 14 years,
              since their days at Obafemi Awolowo University.
            </p>
            <p>
              The idea took shape from lived experience: Sehinde saw grain
              spoilage in Northern Nigeria tied to weak storage and
              coordination. The team set out to build a platform that could make
              logistics more reliable, transparent, and scalable — starting with
              the foundations businesses depend on every day.
            </p>
          </div>

          <blockquote className="mt-10 border-l-4 border-haul-navy bg-[#D7E9F5] px-6 py-6 md:mt-12">
            <p className="text-base  italic leading-relaxed text-haul-primary-heading md:text-[15px]">
              &ldquo;Logistics is not just about moving goods. Without proper
              coordination between transport, warehousing, and distribution,
              costs rise, visibility is lost, and businesses struggle to operate
              efficiently at scale.&rdquo;
            </p>
            <footer className="mt-4 text-[15px] text-slate-600 font-medium">
              — Haul247 Founding Team
            </footer>
          </blockquote>
        </HaulFadeUp>
      </div>
    </section>
  );
}
