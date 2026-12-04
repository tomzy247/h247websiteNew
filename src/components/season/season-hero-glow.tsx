"use client";

import { useSeasonDesign } from "@/components/season/season-design-provider";

/** Golden-hour tint over the home hero — sits above the dark gradient. */
export function SeasonHeroGlow() {
  const seasonOn = useSeasonDesign();
  if (!seasonOn) return null;

  return <div className="festive-hero-warmth" aria-hidden />;
}