"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useCallback, useMemo } from "react";
import { HAUL_BOOK_TRUCK_EVENT } from "@/lib/season-design";
import { useSeasonDesign } from "@/components/season/season-design-provider";
import {
  HERO_ORNAMENT_SWING_PIECES,
  type HeroOrnamentSwingPiece,
} from "@/lib/hero-ornament-sprite";
import { useDampedPendulumSwing } from "@/components/season/use-damped-pendulum-swing";

function SwingPiece({
  piece,
  reduceMotion,
}: {
  piece: HeroOrnamentSwingPiece;
  reduceMotion: boolean;
}) {
  const pendulum = useMemo(
    () => ({
      length: piece.pendulumLength,
      initAngleRad: piece.initAngleRad,
      frictionCoeff: 0.034,
      mass: 1,
    }),
    [piece.pendulumLength, piece.initAngleRad],
  );

  const swingRef = useDampedPendulumSwing(
    !reduceMotion,
    pendulum,
    Math.round(piece.delay * 400),
  );

  return (
    <div
      className="season-hero-ornament-piece"
      style={{
        left: `${piece.x * 100}%`,
        top: `${piece.y * 100}%`,
        width: `${piece.w * 100}%`,
        height: `${piece.h * 100}%`,
        zIndex: piece.zIndex,
      }}
    >
      <div
        ref={swingRef}
        className="season-hero-ornament-piece__swing season-hero-ornament-piece__swing--physics"
      >
        <div
          className="season-hero-ornament-piece__hanger"
          style={{ height: `${piece.hangerLengthRatio * 100}%` }}
          aria-hidden
        />
        <div className="season-hero-ornament-piece__ball">
          <Image
            src={piece.src}
            alt=""
            width={piece.width}
            height={piece.height}
            unoptimized
            draggable={false}
            className="season-hero-ornament-piece__ball-img"
            sizes="96px"
          />
        </div>
      </div>
    </div>
  );
}

/** Gold ornament cluster — persists across hero slides; one entrance on first mount. */
export function SeasonHeroDanglingOrnaments() {
  const seasonOn = useSeasonDesign();
  const reduceMotion = useReducedMotion() === true;

  const onActivate = useCallback(() => {
    window.dispatchEvent(new CustomEvent(HAUL_BOOK_TRUCK_EVENT));
  }, []);

  if (!seasonOn) return null;

  return (
    <div className="season-hero-dangles pointer-events-none absolute top-0 right-0 z-[12]">
      <motion.div
        className="season-hero-dangles__cluster-wrap"
        initial={reduceMotion ? false : { y: -80, opacity: 0 }}
        animate={reduceMotion ? undefined : { y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
        <button
          type="button"
          className="season-hero-ornament-cluster pointer-events-auto"
          onClick={onActivate}
          aria-label="Book a truck for the season"
          title="Book a truck"
        >
          <div className="season-hero-ornament-cluster__pieces" aria-hidden>
            <div className="season-hero-ornament-cluster__rail" aria-hidden />
            {HERO_ORNAMENT_SWING_PIECES.map((piece) => (
              <SwingPiece
                key={piece.id}
                piece={piece}
                reduceMotion={reduceMotion}
              />
            ))}
          </div>
        </button>
      </motion.div>
    </div>
  );
}