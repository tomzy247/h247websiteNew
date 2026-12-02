"use client";

import { useEffect, useRef } from "react";
import { createHeroSnow } from "@/lib/hero-snow";
import { useSeasonDesign } from "@/components/season/season-design-provider";

type HeroSnowCanvasProps = {
  containerRef: React.RefObject<HTMLElement | null>;
};

export function HeroSnowCanvas({ containerRef }: HeroSnowCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const seasonOn = useSeasonDesign();

  useEffect(() => {
    if (!seasonOn) return;

    let disposed = false;
    let cleanup: (() => void) | undefined;

    const mount = () => {
      const container = containerRef.current;
      const canvas = canvasRef.current;
      if (!container || !canvas || disposed) return;

      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      const snow = createHeroSnow(canvas, container);
      const ro = new ResizeObserver(() => snow.resize());
      ro.observe(container);

      const io = new IntersectionObserver(
        (entries) => {
          const visible = entries.some((e) => e.isIntersecting);
          if (visible) snow.start();
          else snow.stop();
        },
        { threshold: 0.05 },
      );
      io.observe(container);
      snow.resize();
      snow.start();

      cleanup = () => {
        io.disconnect();
        ro.disconnect();
        snow.destroy();
      };
    };

    const raf = requestAnimationFrame(mount);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      cleanup?.();
    };
  }, [containerRef, seasonOn]);

  if (!seasonOn) return null;

  return (
    <canvas id="hero-snow" ref={canvasRef} aria-hidden />
  );
}