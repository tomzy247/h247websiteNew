"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import type { KeyboardEvent } from "react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  activeIndexFromScrollProgress,
  clampIndex,
  scrollYForSlideIndex
} from "./business-carousel-scroll-math";
import { SeasonBusinessCarouselGarland } from "@/components/season/season-business-carousel-garland";
import {
  SEASON_CAROUSEL_GARLAND_PARALLAX,
  garlandShiftPx,
} from "@/lib/season-carousel-garland-motion";

type Slide = {
  title: React.ReactNode;
  description: string;
  cta: string;
  ctaHref: string;
  imageSrc: string;
  imageAlt: string;
  flip: boolean;
};

const slides: Slide[] = [
  {
    title: (
      <>
        It goes beyond <span className=" font-semibold">moving goods</span>{" "}from one point to
        other, It&apos;s the <span className=" font-semibold">impact to our clients and their end users</span>{" "}
        for us
      </>
    ),
    description:
      "Logistics is more than transportation. Every movement affects inventory flow, retail shelves, production timelines, and customer experience. We operate with that full impact in mind - not just the journey, but the outcome.",
    cta: "Need a truck or warehouse?",
    ctaHref: "/solutions/haulage",
    imageSrc: "/business-caro-1.png",
    imageAlt: "Loaded truck on a city road",
    flip: false,
  },
  {
    title: (
      <>
        Reliability built into every operation
      </>
    ),
    description:
      "Our logistics operations are guided by clear processes, monitored execution, and defined service standards. This ensures goods move securely, timelines are maintained, and clients remain confident in every delivery.",
    cta: "Need Port Operation Services?",
    ctaHref: "/solutions/port",
    imageSrc: "/business-caro-2.png",
    imageAlt: "Operations staff directing a truck",
    flip: false,
  },
  {
    title: (
      <>
        Logistics services designed for <span className="font-semibold">control and efficiency</span>
      </>
    ),
    description:
      "Our logistics operations are guided by clear processes, monitored execution, and defined service standards. This ensures goods move securely, timelines are maintained, and clients remain confident in every delivery.",
    cta: "Need a Dedicated Asset?",
    ctaHref: "/solutions/dedicated",
    imageSrc: "/business-caro-3.png",
    imageAlt: "Trackers dashboard and route map",
    flip: false,
  }
];

function renderSlidePanels(slide: Slide, slideIndex: number) {
  const textPane = (
    <div className="relative min-h-[360px] overflow-hidden bg-[#1C4863]">
      <div className="absolute inset-0 flex px-8 py-12 text-white md:px-12 md:py-16">
        <div className="flex w-full flex-col justify-between">
          <h2 className="max-w-[560px] text-xl font-medium !leading-normal md:text-3xl md:!leading-normal lg:text-5xl lg:!leading-normal">
            {slide.title}
          </h2>
          <div>
            <p className="mt-8 max-w-[520px] text-[13px] font-light leading-relaxed text-slate-200 md:text-[15px]">
              {slide.description}
            </p>
            <Link
              href={slide.ctaHref}
              className="mt-6 inline-block w-fit border-b border-white/40 pb-1 text-sm font-normal text-white/95"
            >
              {slide.cta}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );

  const imagePane = (
    <div className="relative min-h-[360px] overflow-hidden bg-slate-900">
      <div className="absolute inset-0">
        <Image
          src={slide.imageSrc}
          alt={slide.imageAlt}
          fill
          priority={slideIndex === 0}
          quality={92}
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
    </div>
  );

  return slide.flip ? (
    <>
      {imagePane}
      {textPane}
    </>
  ) : (
    <>
      {textPane}
      {imagePane}
    </>
  );
}

export function BusinessCarousel() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinWrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const fallbackScrollerRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const garlandTrackRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const useFallbackCarousel = reduceMotion === true;
  const [activeIndex, setActiveIndex] = useState(0);

  const slideCount = slides.length;

  const scrollCarouselToIndex = useCallback(
    (index: number) => {
      const st = scrollTriggerRef.current;
      if (!st) return;
      const y = scrollYForSlideIndex(
        clampIndex(index, slideCount),
        slideCount,
        st.start,
        st.end
      );
      window.scrollTo({ top: y, behavior: "smooth" });
    },
    [slideCount]
  );

  const scrollFallbackToIndex = useCallback(
    (index: number) => {
      const el = fallbackScrollerRef.current;
      if (!el) return;
      const w = el.clientWidth;
      if (w <= 0) return;
      const i = clampIndex(index, slideCount);
      el.scrollTo({ left: i * w, behavior: "smooth" });
    },
    [slideCount]
  );

  const goPrev = useCallback(() => {
    if (useFallbackCarousel) {
      scrollFallbackToIndex(activeIndex - 1);
      return;
    }
    scrollCarouselToIndex(activeIndex - 1);
  }, [
    useFallbackCarousel,
    activeIndex,
    scrollCarouselToIndex,
    scrollFallbackToIndex
  ]);

  const goNext = useCallback(() => {
    if (useFallbackCarousel) {
      scrollFallbackToIndex(activeIndex + 1);
      return;
    }
    scrollCarouselToIndex(activeIndex + 1);
  }, [
    useFallbackCarousel,
    activeIndex,
    scrollCarouselToIndex,
    scrollFallbackToIndex
  ]);

  useEffect(() => {
    if (!useFallbackCarousel) return;
    const el = fallbackScrollerRef.current;
    if (!el) return;
    const onScroll = () => {
      const w = el.clientWidth;
      if (w <= 0) return;
      setActiveIndex(clampIndex(Math.round(el.scrollLeft / w), slideCount));
      const garland = garlandTrackRef.current;
      if (garland) {
        const shift = garlandShiftPx(-el.scrollLeft);
        garland.style.transform = `translate3d(${shift}px, 0, 0)`;
      }
    };
    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [useFallbackCarousel, slideCount]);

  useLayoutEffect(() => {
    if (useFallbackCarousel || typeof window === "undefined") return;
    const section = sectionRef.current;
    const track = trackRef.current;
    const pinWrap = pinWrapRef.current;
    if (!section || !track || !pinWrap || slideCount <= 1) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const n = slideCount;

      const slideWidthPx = () =>
        Math.max(1, pinWrap.offsetWidth || window.innerWidth);

      gsap.set(track, { x: 0 });

      const scrollDistance = () => slideWidthPx() * (n - 1);

      const scrollTriggerConfig = {
        trigger: section,
        /* Match sticky SiteHeader (h-[72px]) so pin math aligns with visible viewport */
        start: "top 72px",
        end: () => `+=${scrollDistance()}`,
        pin: true,
        pinSpacing: true,
        scrub: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self: ScrollTrigger) => {
          const next = activeIndexFromScrollProgress(self.progress, n);
          setActiveIndex((prev) => (prev === next ? prev : next));
        },
      };

      const tween = gsap.to(track, {
        x: () => -scrollDistance(),
        ease: "none",
        scrollTrigger: scrollTriggerConfig,
      });

      const garlandTrack = garlandTrackRef.current;
      if (garlandTrack) {
        gsap.to(garlandTrack, {
          x: () => -scrollDistance() * SEASON_CAROUSEL_GARLAND_PARALLAX,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: scrollTriggerConfig.start,
            end: scrollTriggerConfig.end,
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      }

      scrollTriggerRef.current = tween.scrollTrigger ?? null;
    }, section);

    const onResize = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", onResize);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    });

    return () => {
      window.removeEventListener("resize", onResize);
      scrollTriggerRef.current = null;
      ctx.revert();
    };
  }, [useFallbackCarousel, slideCount]);

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  };

  if (useFallbackCarousel) {
    return (
      <section
        ref={sectionRef}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Business highlights"
        aria-live="polite"
        onKeyDown={onKeyDown}
        className="relative overflow-visible bg-white outline-none focus-visible:ring-2 focus-visible:ring-[#1C4863] focus-visible:ring-offset-2"
      >
        <div className="mx-auto">
          <div ref={pinWrapRef} className="relative w-full overflow-hidden">
            <SeasonBusinessCarouselGarland ref={garlandTrackRef} />
            <div
              ref={fallbackScrollerRef}
              className="flex w-full snap-x snap-mandatory overflow-x-auto scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {slides.map((slide, index) => (
                <div
                  key={index}
                  className="w-full min-w-full shrink-0 snap-start"
                  aria-hidden={index !== activeIndex}
                >
                  <article className="relative grid min-h-[620px] md:grid-cols-2">
                    {renderSlidePanels(slide, index)}
                  </article>
                </div>
              ))}
            </div>
            <div className="pointer-events-none absolute bottom-8 right-8 z-10 md:bottom-12 md:right-12">
              <div className="pointer-events-auto flex items-center border border-white">
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={activeIndex === 0}
                  className="flex h-11 w-11 items-center justify-center border-r border-white bg-[#1C4863B2] text-2xl text-white transition enabled:hover:bg-[#1C4863DE] disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Previous slide"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  disabled={activeIndex >= slideCount - 1}
                  className="flex h-11 w-11 items-center justify-center bg-[#1C4863B2] text-2xl text-white transition enabled:hover:bg-[#1C4863DE] disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Next slide"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Business highlights"
      aria-live="polite"
      onKeyDown={onKeyDown}
      className="relative overflow-visible bg-white outline-none focus-visible:ring-2 focus-visible:ring-[#1C4863] focus-visible:ring-offset-2"
    >
      <div className="mx-auto">
        <div ref={pinWrapRef} className="relative w-full overflow-hidden">
          <SeasonBusinessCarouselGarland ref={garlandTrackRef} />
          <div
            ref={trackRef}
            className="flex will-change-transform"
            style={{ width: `${slideCount * 100}%` }}
          >
            {slides.map((slide, index) => (
              <div
                key={index}
                className="shrink-0"
                style={{ width: `${100 / slideCount}%` }}
                aria-hidden={index !== activeIndex}
              >
                <article className="relative grid min-h-[620px] md:grid-cols-2">
                  {renderSlidePanels(slide, index)}
                </article>
              </div>
            ))}
          </div>

          <div className="pointer-events-none absolute bottom-8 right-8 z-10 md:bottom-12 md:right-12">
            <div className="pointer-events-auto flex items-center border border-white">
              <button
                type="button"
                onClick={goPrev}
                disabled={activeIndex === 0}
                className="flex h-11 w-11 items-center justify-center border-r border-white bg-[#1C4863B2] text-2xl text-white transition enabled:hover:bg-[#1C4863DE] disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Previous slide"
              >
                ←
              </button>
              <button
                type="button"
                onClick={goNext}
                disabled={activeIndex >= slideCount - 1}
                className="flex h-11 w-11 items-center justify-center bg-[#1C4863B2] text-2xl text-white transition enabled:hover:bg-[#1C4863DE] disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Next slide"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
