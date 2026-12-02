"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createHeroSnow } from "@/lib/hero-snow";
import { useSeasonDesign } from "@/components/season/season-design-provider";
import { SeasonLoaderSnowflake } from "@/components/season/season-loader-snowflake";

const LOADER_SESSION_KEY = "haul-season-loader-done";
/** Branded loader mark (Haul247 + festive flake), from design sample. */
const SEASON_LOADER_LOGO_SRC = "/images/season-loader-logo.webp";

function shouldRunSeasonLoader(seasonOn: boolean): boolean {
  if (!seasonOn) return false;
  if (typeof window === "undefined") return false;
  try {
    if (sessionStorage.getItem(LOADER_SESSION_KEY) === "1") return false;
  } catch {
    /* continue */
  }
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    try {
      sessionStorage.setItem(LOADER_SESSION_KEY, "1");
    } catch {
      /* ignore */
    }
    return false;
  }
  return true;
}

export function SeasonEntryLoader() {
  const seasonOn = useSeasonDesign();
  const runLoader = useSyncExternalStore(
    () => () => {},
    () => shouldRunSeasonLoader(seasonOn),
    () => false,
  );
  const [leaving, setLeaving] = useState(false);
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);
  const loaderRef = useRef<HTMLDivElement>(null);
  const snowCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!runLoader || done) return;

    let cancelled = false;

    const progressTimer = window.setInterval(() => {
      setProgress((p) => Math.min(0.92, p + 0.08));
    }, 120);

    const finish = () => {
      if (cancelled) return;
      window.clearInterval(progressTimer);
      setProgress(1);
      window.setTimeout(() => setLeaving(true), 280);
      window.setTimeout(() => {
        setDone(true);
        try {
          sessionStorage.setItem(LOADER_SESSION_KEY, "1");
        } catch {
          /* ignore */
        }
      }, 1100);
    };

    if (document.readyState === "complete") {
      window.setTimeout(finish, 600);
    } else {
      window.addEventListener("load", () => window.setTimeout(finish, 400), {
        once: true,
      });
      window.setTimeout(finish, 2800);
    }

    return () => {
      cancelled = true;
      window.clearInterval(progressTimer);
    };
  }, [runLoader, done]);

  useEffect(() => {
    if (!runLoader || done || leaving) return;

    let teardown: (() => void) | undefined;
    const rafId = requestAnimationFrame(() => {
      const container = loaderRef.current;
      const canvas = snowCanvasRef.current;
      if (!container || !canvas) return;

      const snow = createHeroSnow(canvas, container);
      const ro = new ResizeObserver(() => snow.resize());
      ro.observe(container);
      snow.resize();
      snow.start();

      teardown = () => {
        ro.disconnect();
        snow.destroy();
      };
    });

    return () => {
      cancelAnimationFrame(rafId);
      teardown?.();
    };
  }, [runLoader, done, leaving]);

  if (!runLoader || done) return null;

  return (
    <div
      ref={loaderRef}
      className={`season-entry-loader${leaving ? " out" : ""}`}
      aria-hidden
    >
      <canvas
        ref={snowCanvasRef}
        className="season-entry-loader__snow"
        aria-hidden
      />
      <div className="season-entry-loader__content">
        <div className="season-entry-loader__brand">
          <Image
            src={SEASON_LOADER_LOGO_SRC}
            alt=""
            width={240}
            height={159}
            className="season-entry-loader__logo"
            priority
            unoptimized
          />
          <SeasonLoaderSnowflake />
        </div>
        <div className="bar">
          <i style={{ transform: `scaleX(${progress})` }} />
        </div>
      </div>
    </div>
  );
}