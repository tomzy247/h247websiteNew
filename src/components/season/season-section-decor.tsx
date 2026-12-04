"use client";

import { useSeasonDesign } from "@/components/season/season-design-provider";
import { SeasonOrnamentPhoto } from "@/components/season/season-ornament-photo";
import {
  SEASON_ORNAMENT_ASSETS,
  seasonOrnamentAssetForVariant,
  type SeasonDecorVariant,
} from "@/lib/season-ornament-assets";

export type { SeasonDecorVariant };

type SeasonSectionDecorProps = {
  variant: SeasonDecorVariant;
  className?: string;
};

export function SeasonSectionDecor({
  variant,
  className = "",
}: SeasonSectionDecorProps) {
  const seasonOn = useSeasonDesign();
  if (!seasonOn) return null;

  const base = `season-ornament season-ornament--${variant} pointer-events-none select-none ${className}`.trim();

  if (variant === "fairy-lights") {
    const a = SEASON_ORNAMENT_ASSETS.ornamentRedSilver;
    const b = SEASON_ORNAMENT_ASSETS.ornamentRedGold;
    return (
      <div className={base} aria-hidden>
        <div className="season-ornament-garland">
          <SeasonOrnamentPhoto asset={a} className="season-ornament-garland__item" />
          <SeasonOrnamentPhoto asset={b} className="season-ornament-garland__item season-ornament-garland__item--sm" />
          <SeasonOrnamentPhoto asset={a} className="season-ornament-garland__item" />
        </div>
      </div>
    );
  }

  const asset = seasonOrnamentAssetForVariant(variant);
  if (!asset) return null;

  const sway =
    variant === "bells" ||
    variant === "bauble" ||
    variant === "candy-cane" ||
    variant === "bow" ||
    variant === "gingerbread";

  const body = <SeasonOrnamentPhoto asset={asset} />;

  if (sway) {
    return (
      <div
        className={`${base} season-ornament--interactive`}
        aria-hidden
      >
        <div className="season-ornament__sway">{body}</div>
      </div>
    );
  }

  return (
    <div className={`${base} season-ornament--interactive`} aria-hidden>
      {body}
    </div>
  );
}