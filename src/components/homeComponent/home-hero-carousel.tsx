"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { HaulFadeUp } from "@/components/haul-fade-up";
import { RequestFormInput } from "@/components/request-form/request-form-input";
import { RequestFormModal } from "@/components/request-form/request-form-modal";
import { RequestFormSelect } from "@/components/request-form/request-form-select";
import { TruckRequestFormModal } from "@/components/request-form/truck-request-form-modal";
import { WarehouseRequestFormModal } from "@/components/request-form/warehouse-request-form-modal";
import { useCallback, useEffect, useRef, useState } from "react";
import { HeroSnowCanvas } from "@/components/season/hero-snow-canvas";
import { SeasonHeroDanglingOrnaments } from "@/components/season/season-hero-dangling-ornaments";
import { SeasonHeroGlow } from "@/components/season/season-hero-glow";
import { HAUL_BOOK_TRUCK_EVENT } from "@/lib/season-design";
import { AnimateBtn } from "../animate-btn";
import { ScrollMouseIcon } from "../scroll-mouse-icon";

type HomeHeroPrimaryAction = "truck" | "port" | "warehouse" | "dedicated";

export type HomeHeroSlide = {
  imgLink: string;
  fullVideoLink: string;
  title: string;
  note: string;
  primaryCtaLabel: string;
  primaryCtaAction: HomeHeroPrimaryAction;
  secondaryCtaHref: string;
  miniCardTitle: string;
  miniNote: string;
  /** When set, mini card shows a video player; otherwise the mini card uses `imgLink` as a still image. */
  miniVideoLink?: string;
};

type HomeHeroCarouselProps = {
  slides: HomeHeroSlide[];
};

function HeroMiniLoopVideo({
  src,
  poster,
  title,
  allowMotion
}: {
  src: string;
  poster: string;
  title: string;
  allowMotion: boolean;
}) {
  const isGifSource = /\.gif(\?.*)?$/i.test(src);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (isGifSource) return;
    const el = ref.current;
    if (!el) return;
    if (!allowMotion) {
      el.pause();
      return;
    }
    void el.play().catch(() => {});
  }, [src, allowMotion, isGifSource]);

  if (isGifSource) {
    return (
      <img
        src={src}
        alt={`${title} background animation`}
        className="h-full w-full object-cover"
        loading="eager"
      />
    );
  }

  return (
    <video
      ref={ref}
      className="h-full w-full object-cover"
      src={src}
      poster={poster}
      loop
      muted
      playsInline
      preload="auto"
      disablePictureInPicture
      autoPlay={allowMotion}
      aria-label={`${title} background video`}
    />
  );
}

export function HomeHeroCarousel({ slides }: HomeHeroCarouselProps) {
  const heroContentRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [isTruckRequestOpen, setIsTruckRequestOpen] = useState(false);
  const [isPortRequestOpen, setIsPortRequestOpen] = useState(false);
  const [isWarehouseRequestOpen, setIsWarehouseRequestOpen] = useState(false);
  const [isDedicatedRequestOpen, setIsDedicatedRequestOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const openTruck = () => setIsTruckRequestOpen(true);
    window.addEventListener(HAUL_BOOK_TRUCK_EVENT, openTruck);
    return () => window.removeEventListener(HAUL_BOOK_TRUCK_EVENT, openTruck);
  }, []);
  const slide = slides[index];
  const duration = reduceMotion ? 0 : 0.45;

  const goNext = useCallback(() => {
    setIndex((i) => (i + 1) % slides.length);
  }, [slides.length]);

  // Auto-advance every 7 seconds
  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setTimeout(goNext, 7000);
    return () => window.clearTimeout(timer);
  }, [index, goNext, reduceMotion]);

  const textMotion = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -16 },
        transition: { duration, ease: [0.4, 0, 0.2, 1] as const },
      };

  const staggerContainerVariants = reduceMotion
    ? undefined
    : {
        hidden: {},
        show: {
          transition: {
            staggerChildren: 0.22,
            delayChildren: 0.08
          }
        },
        exit: {
          transition: {
            staggerChildren: 0.14,
            staggerDirection: -1
          }
        }
      };

  const staggerItemVariants = reduceMotion
    ? undefined
    : {
        hidden: { opacity: 0, y: 30 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.72, ease: [0.16, 1, 0.3, 1] as const }
        },
        exit: {
          opacity: 0,
          y: -24,
          transition: { duration: 0.45, ease: [0.4, 0, 1, 1] as const }
        }
      };

  const handlePrimaryCtaClick = useCallback(() => {
    switch (slide.primaryCtaAction) {
      case "truck":
        setIsTruckRequestOpen(true);
        break;
      case "port":
        setIsPortRequestOpen(true);
        break;
      case "warehouse":
        setIsWarehouseRequestOpen(true);
        break;
      case "dedicated":
        setIsDedicatedRequestOpen(true);
        break;
      default:
        break;
    }
  }, [slide.primaryCtaAction]);

  return (
    <section
      id="hero"
      className="relative h-[calc(100vh-72px)] min-h-[680px] overflow-hidden text-white"
    >
      <div className="absolute inset-0">
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={(slide.miniVideoLink ?? slide.imgLink) + index}
            className="absolute inset-0"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration, ease: "easeInOut" }}
          >
            <div className={`absolute inset-0${reduceMotion ? "" : " haul-ken-burns"}`}>
              {slide.miniVideoLink ? (
                <HeroMiniLoopVideo
                  src={slide.fullVideoLink}
                  poster={slide.imgLink}
                  title={slide.title}
                  allowMotion={reduceMotion !== true}
                />
              ) : (
                <Image
                  src={slide.imgLink}
                  alt=""
                  fill
                  priority={index === 0}
                  quality={92}
                  className="object-cover"
                  sizes="100vw"
                />
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/45 to-slate-950/10" />
      <SeasonHeroGlow />
      <SeasonHeroDanglingOrnaments />

      <div
        ref={heroContentRef}
        className="relative z-10 mx-auto flex min-h-[680px] w-full max-w-[1280px] flex-col px-6 pb-20 pt-8 lg:min-h-[760px] lg:px-10 lg:pb-28 lg:pt-[108px]"
      >
        <HeroSnowCanvas containerRef={heroContentRef} />
        <div className="relative z-[2] flex w-full flex-1 flex-col">
        <div className="max-w-xl">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={index}
              variants={staggerContainerVariants}
              initial={reduceMotion ? false : "hidden"}
              animate={reduceMotion ? undefined : "show"}
              exit={reduceMotion ? undefined : "exit"}
            >
              <motion.h1
                className="text-[clamp(1.5rem,5vw,2.5rem)] font-semibold leading-tight"
                variants={staggerItemVariants}
              >
                {slide.title}
              </motion.h1>
              <motion.hr className="my-4" variants={staggerItemVariants} />
              <motion.div
                variants={staggerItemVariants}
                className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-normal text-white/65"
              >
                
                <span className="h-1.5 w-1.5 rounded-full bg-green-400" aria-hidden />
                <span>3310+ Trucks</span>
                <span aria-hidden className="text-white/30">·</span>
                <span>6931+ Trips Completed</span>
              </motion.div>
              <motion.p
                className="mt-4 max-w-lg text-base leading-tight md:leading-relaxed  text-slate-100/90 md:text-[15px]"
                variants={staggerItemVariants}
              >
                {slide.note}
              </motion.p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-10 flex flex-wrap gap-3">
            <AnimateBtn
              onClick={handlePrimaryCtaClick}
              borderColor="#ffffff"
              color="#ffffff"
              hoverColor="#1C4863"
              hoverBgColor="#ffffff"
              className="min-h-[44px] w-full lg:min-w-[200px]  md:w-auto"
            >
              {slide.primaryCtaLabel}
            </AnimateBtn>
            <AnimateBtn
              href={slide.secondaryCtaHref}
              borderColor="#ffffff"
              color="#ffffff"
              hoverColor="#1C4863"
              hoverBgColor="#ffffff"
              className="min-h-[44px] w-full lg:min-w-[200px]  md:w-auto"
            >
              Explore Solutions
            </AnimateBtn>
          </div>
          <p className="mt-4 text-[11px] font-normal text-white/45">
            Own a truck or warehouse?{" "}
            <a href="/partners" className="text-white/65 underline hover:text-white transition-colors">
              Partner your assets →
            </a>
          </p>

          {/* Slide progress indicators */}
          <div className="mt-6 flex items-center gap-2" aria-label="Slide indicators">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                className={`h-[2px] rounded-full transition-all duration-500 ${
                  i === index ? "w-8 bg-white" : "w-2.5 bg-white/35 hover:bg-white/60"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="mt-auto hidden text-white/80 md:block">
          <ScrollMouseIcon />
          <p className="mt-2 text-sm">Scroll Down</p>
        </div>
        </div>
      </div>

      <HaulFadeUp
        as="div"
        transitionDelayMs={180}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-end px-6 pb-6 lg:px-10 md:pr-[0px] lg:pr-[0px] md:pb-0"
      >
        <article className="pointer-events-auto grid w-full max-w-[480px] overflow-hidden  bg-[#091822]/95 md:grid-cols-2">
          <div className="p-6">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={index} {...textMotion}>
                <p className="text-xl md:text-[15px] font-semibold">
                  {slide.miniCardTitle}
                </p>
                <p className="mt-[18px] text-sm md:text-[12px] font-light leading-relaxed text-slate-200">
                  {slide.miniNote}
                </p>
              </motion.div>
            </AnimatePresence>
            <button
              type="button"
              onClick={goNext}
              className="mt-[13px] inline-flex items-center gap-2 text-left text-sm md:text-[12px] font-normal text-white/95 transition hover:text-white underline"
              aria-label={`Next vertical: ${slides[(index + 1) % slides.length]?.miniCardTitle ?? "slide"}`}
            >
              Next Verticals{" "}
              <Image
                src="/images/arrFwd.png"
                alt=""
                width={16}
                height={1}
                className="object-contain"
              />
            </button>
          </div>
          <div className="relative min-h-[180px] hidden md:block">
            <AnimatePresence initial={false} mode="sync">
              <motion.div
                key={(slide.miniVideoLink ?? slide.imgLink) + index}  
                className="absolute inset-0"
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0 }}
                transition={{ duration, ease: "easeInOut" }}
              >
                {slide.miniVideoLink ? (
                  <HeroMiniLoopVideo
                    src={slide.miniVideoLink}
                    poster={slide.imgLink}
                    title={slide.miniCardTitle}
                    allowMotion={reduceMotion !== true}
                  />
                ) : (
                  <Image
                    src={slide.imgLink}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 240px"
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </article>
      </HaulFadeUp>

      <TruckRequestFormModal
        isOpen={isTruckRequestOpen}
        onClose={() => setIsTruckRequestOpen(false)}
      />
      <WarehouseRequestFormModal
        isOpen={isWarehouseRequestOpen}
        onClose={() => setIsWarehouseRequestOpen(false)}
      />
      <RequestFormModal
        isOpen={isDedicatedRequestOpen}
        onClose={() => setIsDedicatedRequestOpen(false)}
        title="Dedicated Assets Request Form"
        headerImageSrc="/images/truck-request-modal-header.png"
        submitLabel="Send Onboard Request"
      >
        <p className="mt-8 text-[14px] font-[500] leading-tight text-[#1C4863]">
          Basic Information
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-2 md:gap-8">
          <RequestFormInput placeholder="Enter Client Name" />
          <RequestFormInput placeholder="Enter Contact Person Name" />
          <RequestFormInput type="email" placeholder="Contact Person Email" />
          <RequestFormInput placeholder="Enter Phone Number" />
        </div>

        <p className="mt-8 text-[14px] font-[500] leading-tight text-[#1C4863]">
          Consignment Info
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-2 md:gap-8">
          <RequestFormSelect defaultValue="">
            <option value="" disabled>What do you want to move?</option>
            <option>Dedicated Trucks</option>
            <option>Dedicated Warehouse Space</option>
            <option>Dedicated Mixed Assets</option>
          </RequestFormSelect>
          <RequestFormSelect defaultValue="">
            <option value="" disabled>Est. Monthly Volume E.g 50 tons</option>
            <option>Under 10 tons</option>
            <option>10 - 50 tons</option>
            <option>50+ tons</option>
          </RequestFormSelect>
          <RequestFormSelect defaultValue="">
            <option value="" disabled>Select Primary Route</option>
            <option>Lagos - Ibadan</option>
            <option>Apapa - Kano</option>
            <option>Port Harcourt - Aba</option>
          </RequestFormSelect>
        </div>

        <p className="mt-8 text-[14px] font-[500] leading-tight text-[#1C4863]">
          Operation Urgency
        </p>
        <p className="mt-3 text-[14px] font-[300] text-[#607481]">
          How soon do you need this service?
        </p>
        <div className="mt-4 flex flex-wrap gap-x-10 gap-y-3 text-[14px] font-[300] text-[#607481]">
          <label className="inline-flex items-center gap-3">
            <input type="radio" name="hero-dedicated-urgency" defaultChecked />
            Immediately
          </label>
          <label className="inline-flex items-center gap-3">
            <input type="radio" name="hero-dedicated-urgency" />
            Within a week
          </label>
          <label className="inline-flex items-center gap-3">
            <input type="radio" name="hero-dedicated-urgency" />
            Just exploring
          </label>
        </div>
      </RequestFormModal>
      <RequestFormModal
        isOpen={isPortRequestOpen}
        onClose={() => setIsPortRequestOpen(false)}
        title="Port Operations Request Form"
        headerImageSrc="/images/truck-request-modal-header.png"
        submitLabel="Send Onboard Request"
      >
        <p className="mt-8 text-[14px] font-[500] leading-tight text-[#1C4863]">
          Basic Information
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-2 md:gap-8">
          <RequestFormInput placeholder="Enter Client Name" />
          <RequestFormInput placeholder="Enter Contact Person Name" />
          <RequestFormInput type="email" placeholder="Contact Person Email" />
          <RequestFormInput placeholder="Enter Phone Number" />
        </div>

        <p className="mt-8 text-[14px] font-[500] leading-tight text-[#1C4863]">
          Consignment Info
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-2 md:gap-8">
          <RequestFormSelect defaultValue="">
            <option value="" disabled>What do you want to move?</option>
            <option>Containerized Goods</option>
            <option>Bulk Cargo</option>
            <option>Break-bulk Cargo</option>
          </RequestFormSelect>
          <RequestFormSelect defaultValue="">
            <option value="" disabled>Est. Monthly Volume E.g 50 tons</option>
            <option>Under 10 tons</option>
            <option>10 - 50 tons</option>
            <option>50+ tons</option>
          </RequestFormSelect>
          <RequestFormSelect defaultValue="">
            <option value="" disabled>Select Primary Route</option>
            <option>Apapa - Lagos Mainland</option>
            <option>Tin Can - Ibadan</option>
            <option>Onne - Aba</option>
          </RequestFormSelect>
        </div>

        <p className="mt-8 text-[14px] font-[500] leading-tight text-[#1C4863]">
          Operation Urgency
        </p>
        <p className="mt-3 text-[14px] font-[300] text-[#607481]">
          How soon do you need this service?
        </p>
        <div className="mt-4 flex flex-wrap gap-x-10 gap-y-3 text-[14px] font-[300] text-[#607481]">
          <label className="inline-flex items-center gap-3">
            <input type="radio" name="hero-port-urgency" defaultChecked />
            Immediately
          </label>
          <label className="inline-flex items-center gap-3">
            <input type="radio" name="hero-port-urgency" />
            Within a week
          </label>
          <label className="inline-flex items-center gap-3">
            <input type="radio" name="hero-port-urgency" />
            Just exploring
          </label>
        </div>
      </RequestFormModal>
    </section>
  );
}
