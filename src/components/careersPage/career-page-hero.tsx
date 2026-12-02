"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useCallback, useRef } from "react";
import { HaulFadeUp } from "@/components/haul-fade-up";
import { ScrollMouseIcon } from "@/components/scroll-mouse-icon";

export function CareerPageHero() {
  const prefersReducedMotion = useReducedMotion();
  const bannerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ["start end", "end start"]
  });
  const bannerWidth = useTransform(scrollYProgress, [0, 0.55], ["80vw", "100vw"]);

  const handleScrollToRoles = useCallback(() => {
    const section = document.getElementById("open-roles");
    if (!section) return;
    section.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
      inline: "nearest"
    });
  }, [prefersReducedMotion]);

  return (
    <section className="bg-white py-10 md:py-12">
      <div className="mx-auto w-full max-w-7xl px-6">
        <div>
          <HaulFadeUp
            as="h1"
            className="max-w-5xl text-4xl font-medium leading-tight text-haul-navy md:text-5xl lg:text-[45px] text-[#1C4863]"
          >
            Build your Career with Us
          </HaulFadeUp>
          <HaulFadeUp
            as="p"
            delayStep={1}
            className="mt-[30px]  text-xl font-light md:text-[17px] text-[#1C4863]"
          >
            We&apos;d love you to join us and build your career with superstars
          </HaulFadeUp>
        </div>
      </div>

      <motion.div
        ref={bannerRef}
        style={prefersReducedMotion ? undefined : { width: bannerWidth }}
        className="relative mx-auto mt-12 h-[507px] w-[80vw] overflow-hidden hidden"
      >
        <div className="absolute inset-0">
          <Image
            src="/careers/hero-team2.png"
            alt="Haul247 team collaborating in the office"
            fill
            priority
            quality={92}
            className="object-cover object-[center_65%] will-change-transform"
            sizes="100vw"
          />
        </div>

        <button
          type="button"
          onClick={handleScrollToRoles}
          className="absolute bottom-6 left-6 text-left text-white md:bottom-10 md:left-10"
        >
          <ScrollMouseIcon className="text-white" />
          <p className="mt-2 text-xs font-medium text-[#1C4863] md:text-[12px]">
            Scroll Down to Explore
          </p>
        </button>
      </motion.div>
    </section>
  );
}
