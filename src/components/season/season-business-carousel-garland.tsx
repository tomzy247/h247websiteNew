"use client";

import Image from "next/image";
import { forwardRef } from "react";
import { useSeasonDesign } from "@/components/season/season-design-provider";
import { SEASON_ORNAMENT_ASSETS } from "@/lib/season-ornament-assets";

const garland = SEASON_ORNAMENT_ASSETS.garlandBanner;

/** Full-width garland along the top of the business carousel; inner track scrolls via parallax. */
export const SeasonBusinessCarouselGarland = forwardRef<HTMLDivElement>(
  function SeasonBusinessCarouselGarland(_props, ref) {
  const seasonOn = useSeasonDesign();
  if (!seasonOn) return null;

  return (
    <div className="season-carousel-garland pointer-events-none" aria-hidden>
      <div ref={ref} className="season-carousel-garland__track">
        <Image
          src={garland.src}
          alt=""
          width={garland.width}
          height={garland.height}
          unoptimized
          draggable={false}
          className="season-carousel-garland__img"
          sizes="115vw"
          priority
        />
      </div>
    </div>
  );
  },
);