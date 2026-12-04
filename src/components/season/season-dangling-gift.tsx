"use client";

import { useCallback } from "react";
import { HAUL_BOOK_TRUCK_EVENT } from "@/lib/season-design";
import { useSeasonDesign } from "@/components/season/season-design-provider";
import { SeasonOrnamentPhoto } from "@/components/season/season-ornament-photo";
import { SEASON_ORNAMENT_ASSETS } from "@/lib/season-ornament-assets";

type SeasonDanglingGiftProps = {
  className?: string;
};

/** Interactive dangling ornament — hero top-right; opens truck request flow. */
export function SeasonDanglingGift({ className = "" }: SeasonDanglingGiftProps) {
  const seasonOn = useSeasonDesign();

  const onActivate = useCallback(() => {
    window.dispatchEvent(new CustomEvent(HAUL_BOOK_TRUCK_EVENT));
  }, []);

  if (!seasonOn) return null;

  return (
    <div
      className={`season-dangling-gift season-dangling-gift--real pointer-events-none ${className}`.trim()}
      aria-hidden={false}
    >
      <button
        type="button"
        className="season-dangling-gift__trigger pointer-events-auto"
        onClick={onActivate}
        aria-label="Book a truck for the season"
        title="Book a truck"
      >
        <span className="season-dangling-gift__string" aria-hidden />
        <span className="season-dangling-gift__swing">
          <SeasonOrnamentPhoto
            asset={SEASON_ORNAMENT_ASSETS.ornamentRedSilver}
            className="season-dangling-gift__bauble"
            priority
          />
        </span>
      </button>
    </div>
  );
}