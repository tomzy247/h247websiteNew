"use client";

import { HaulFadeUp } from "@/components/haul-fade-up";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  formatMetricCounterValue,
  parseMetricCounterSpec
} from "./metric-counter";

const metrics = [
  {
    value: "4,210,163.26 KM+",
    label: "Distance covered across active operations"
  },
  {
    value: "6,931+ Trips",
    label: "Completed across multiple routes"
  },
  {
    value: "3,310+ Trucks",
    label: "Integrated within our network"
  },
  {
    value: "30+ enterprise clients",
    label: "Serving across multiple industries"
  },
  {
    value: "20 Dedicated Assets",
    label: "Deployed across operations"
  },
  {
    value: "10+ Industries",
    label: "Supported across logistics needs"
  }
];

function cellClasses(index: number) {
  const topRow = index < 3;
  const rightColumn = index % 3 === 2;

  return [
    "px-5 py-9 text-left md:px-8 md:py-11 lg:px-10",
    "border-b border-white/50 last:border-b-0",
    "md:border-b-0",
    topRow ? " border-b md:border-b md:border-white/50" : "",
    !rightColumn ? "md:border-r md:border-white/50" : ""
  ]
    .filter(Boolean)
    .join(" ");
}

function easeOutCubic(t: number): number {
  return 1 - (1 - t) ** 3;
}

function MetricCount({ value }: { value: string }) {
  const spec = useMemo(() => parseMetricCounterSpec(value), [value]);
  const [text, setText] = useState(() => formatMetricCounterValue(spec, 0));
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    let rafId = 0;
    let startTs = 0;
    let hasAnimated = false;
    const durationMs = 1200;
    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const cancel = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = (ts: number) => {
      if (startTs === 0) startTs = ts;
      const p = Math.min(1, (ts - startTs) / durationMs);
      const eased = easeOutCubic(p);
      setText(formatMetricCounterValue(spec, spec.target * eased));
      if (p < 1) rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) {
          if (reduceMotion) {
            setText(formatMetricCounterValue(spec, spec.target));
            return;
          }
          cancel();
          startTs = 0;
          rafId = requestAnimationFrame(tick);
          hasAnimated = true;
        } else if (hasAnimated && !reduceMotion) {
          cancel();
          setText(formatMetricCounterValue(spec, 0));
          hasAnimated = false;
        }
      },
      { threshold: 0.25, rootMargin: "0px 0px -20px 0px" }
    );

    observer.observe(el);
    return () => {
      cancel();
      observer.disconnect();
    };
  }, [spec]);

  return <span ref={ref}>{text}</span>;
}

export function AboutOperationalScaleSection() {
  const delays = [1, 2, 3, 4, 5, undefined] as const;

  return (
    <section
      className="bg-white py-14 text-slate-900 md:py-20"
      aria-labelledby="our-impact-heading"
    >
      <div className="mx-auto w-full max-w-7xl px-6">
        <HaulFadeUp as="div" className="max-w-3xl">
        <div className="flex items-center gap-3">
          <span className="h-[2px] w-[23px] bg-[#F2AF75]" aria-hidden />
          <p className="text-sm text-[#1C4863]">Our Impact</p>
        </div>
          
          <h2
            id="our-impact-heading"
            className="mt-4 text-3xl font-medium leading-tight text-haul-primary-heading md:text-[45px] md:leading-[1.1]"
          >
            Measured in real
            <br />
            results.
          </h2>
        </HaulFadeUp>

        <div className="mt-10 bg-[#091822] text-white md:mt-14">
          <div className="grid grid-cols-1 md:grid-cols-3">
          {metrics.map((item, index) => (
            <HaulFadeUp
              as="article"
              key={item.value}
              delayStep={delays[index]}
              className={cellClasses(index)}
            >
              <p className="text-2xl font-semibold leading-tight md:text-[30px]">
                <MetricCount value={item.value} />
              </p>
              <p className="mt-3 text-sm leading-relaxed text-white/80 md:text-[12px] font-light">
                {item.label}
              </p>
            </HaulFadeUp>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
