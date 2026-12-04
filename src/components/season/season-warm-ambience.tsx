"use client";

import { useSeasonDesign } from "@/components/season/season-design-provider";

/** Sitewide soft light wash — stays behind all UI (z-index 0). */
export function SeasonWarmAmbience() {
  const seasonOn = useSeasonDesign();
  if (!seasonOn) return null;

  return (
    <div className="season-warm-ambience" aria-hidden>
      <span className="season-warm-ambience__orb season-warm-ambience__orb--1" />
      <span className="season-warm-ambience__orb season-warm-ambience__orb--2" />
      <span className="season-warm-ambience__orb season-warm-ambience__orb--3" />
    </div>
  );
}