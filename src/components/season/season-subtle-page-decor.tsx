"use client";

import { useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState, type CSSProperties } from "react";
import { useSeasonDesign } from "@/components/season/season-design-provider";
import {
  flakeParallaxOffset,
  SEASON_SUBTLE_SNOWFLAKES,
  shouldShowSubtleSeasonPageDecor,
} from "@/lib/season-page-path";

function SubtleSnowflakes({ interactive }: { interactive: boolean }) {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const onPointerMove = useCallback(
    (event: PointerEvent) => {
      if (!interactive) return;
      setMouse({ x: event.clientX, y: event.clientY });
    },
    [interactive],
  );

  useEffect(() => {
    if (!interactive) return;
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [interactive, onPointerMove]);

  return (
    <>
      {SEASON_SUBTLE_SNOWFLAKES.map((flake, index) => {
        const parallax = interactive
          ? flakeParallaxOffset(
              flake,
              mouse.x,
              mouse.y,
              typeof window !== "undefined" ? window.innerWidth : 1,
              typeof window !== "undefined" ? window.innerHeight : 1,
            )
          : { x: 0, y: 0 };
        const fallStyle = {
          left: `${flake.leftPct}%`,
          animationDelay: `${flake.delaySec}s`,
          animationDuration: `${flake.durationSec}s`,
          fontSize: `${flake.sizePx}px`,
        } satisfies CSSProperties;

        return (
          <div
            key={`${flake.leftPct}-${flake.delaySec}`}
            className={
              interactive
                ? "season-subtle-page__flake-fall season-subtle-page__flake-fall--interactive"
                : "season-subtle-page__flake-fall"
            }
            style={fallStyle}
          >
            <div
              className="season-subtle-page__flake-parallax"
              style={{
                transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
              }}
            >
              <span className="season-subtle-page__flake season-subtle-page__flake--on-light">
                ❄
              </span>
              <span className="season-subtle-page__flake season-subtle-page__flake--on-dark">
                ❄
              </span>
            </div>
          </div>
        );
      })}
    </>
  );
}

/** Soft seasonal accents on About, Solutions, Careers, etc. — not the home page. */
export function SeasonSubtlePageDecor() {
  const pathname = usePathname() ?? "/";
  const seasonOn = useSeasonDesign();
  const reduceMotion = useReducedMotion() === true;

  if (!shouldShowSubtleSeasonPageDecor(pathname, seasonOn)) return null;

  return (
    <div className="season-subtle-page" aria-hidden>
      <div className="season-subtle-page__wash" />
      <span className="season-subtle-page__corner season-subtle-page__corner--tl">
        ✦
      </span>
      <span className="season-subtle-page__corner season-subtle-page__corner--br">
        ✦
      </span>
      <SubtleSnowflakes interactive={!reduceMotion} />
    </div>
  );
}