"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useCallback, useRef } from "react";
import { HaulFadeUp } from "@/components/haul-fade-up";
import { ScrollMouseIcon } from "@/components/scroll-mouse-icon";
import { AnimateBtn } from "../animate-btn";

export function PartnersPageHero() {
  const prefersReducedMotion = useReducedMotion();
  const introRef = useRef<HTMLDivElement>(null);
  const seaSectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: introScrollProgress } = useScroll({
    target: introRef,
    offset: ["start 85%", "end 20%"]
  });
  const { scrollYProgress } = useScroll({
    target: seaSectionRef,
    offset: ["start end", "end start"]
  });
  const introOpacity = useTransform(introScrollProgress, [0, 0.16, 0.62, 1], [0, 1, 1, 0]);
  const ctaOpacity = useTransform(introScrollProgress, [0.08, 0.22, 0.72, 1], [0, 1, 1, 0]);
  const seaWidth = useTransform(scrollYProgress, [0, 0.55], ["80vw", "100vw"]);
  const handlePartnerAssetScroll = useCallback(() => {
    const section = document.getElementById("truck-form");
    if (!section) return;
    section.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "center",
      inline: "nearest"
    });
  }, [prefersReducedMotion]);

  return (
    <section className="bg-white py-10 md:py-12">
      <div className="mx-auto w-full max-w-7xl px-6">
        <div ref={introRef}>
          <HaulFadeUp as="h1" className="max-w-5xl text-4xl font-medium leading-tight text-haul-navy md:text-5xl lg:text-[45px]">
            Operate Within Structured Demand
          </HaulFadeUp>
          <HaulFadeUp
            as="p"
            delayStep={1}
            className="mt-5 max-w-4xl text-xl leading-relaxed text-slate-600 md:text-[25px] md:leading-[1.45]"
          >
            Integrate your trucks or warehouse assets into a professionally
            managed logistics network built on defined standards, real enterprise
            demand, and measurable performance.
          </HaulFadeUp>
        </div>

        <HaulFadeUp
          as="div"
          delayStep={2}
          className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:gap-0"
        >
          <AnimateBtn
            type="button"
            onClick={handlePartnerAssetScroll}
            borderColor="#21445B"
            color="#21445B"
            hoverColor="#ffffff"
            activeColor="#ffffff"
            hoverBgColor="#21445B"
          >
            Partner Your Asset
          </AnimateBtn>

          <span
            className="mx-4 hidden h-10 w-px bg-haul-navy/50 md:block"
            aria-hidden
          />
          <AnimateBtn
            href={"/contact"}
            // fullWidth
            borderColor="#21445B"
            color="#21445B"
            hoverColor="#ffffff"
            activeColor="#ffffff"
            hoverBgColor="#21445B"
          >
            Speak to Our Operations Team
          </AnimateBtn>
        </HaulFadeUp>
      </div>

      <motion.div
        ref={seaSectionRef}
        style={prefersReducedMotion ? undefined : { width: seaWidth }}
        className="relative mx-auto mt-12 h-[507px] w-[80vw] overflow-hidden"
      >
        <div className="absolute inset-0">
          <Image
            src="/images/seaImg.png"
            alt="Container ship at sea"
            fill
            priority
            quality={92}
            className="object-cover will-change-transform"
            sizes="100vw"
          />
        </div>
        <div className="pointer-events-none absolute bottom-8 left-6 text-white md:bottom-12 md:left-12">
        <ScrollMouseIcon className="text-white" />
          <p className="mt-2 text-xs text-white/90 md:text-sm">
            Scroll Down to Explore
          </p>
        </div>
      </motion.div>
    </section>
  );
}
