export type SeasonDecorVariant =
  | "wreath"
  | "fairy-lights"
  | "bells"
  | "bow"
  | "candy-cane"
  | "bauble"
  | "gingerbread";

export type SeasonOrnamentAsset = {
  src: string;
  width: number;
  height: number;
};

/** Photoreal season ornaments (user-provided PNGs). */
export const SEASON_ORNAMENT_ASSETS = {
  wreath: {
    src: "/images/season/wreath-santa.png",
    width: 710,
    height: 710,
  },
  bells: {
    src: "/images/season/bells.png",
    width: 124,
    height: 124,
  },
  ornamentRedSilver: {
    src: "/images/season/ornament-red-silver.png",
    width: 130,
    height: 130,
  },
  ornamentRedGold: {
    src: "/images/season/ornament-red-gold.png",
    width: 68,
    height: 68,
  },
  giftLifestyle: {
    src: "/images/season/gift-lifestyle.png",
    width: 400,
    height: 500,
  },
  giftBox: {
    src: "/images/season/gift-box.png",
    width: 1024,
    height: 710,
  },
  candyCaneBow: {
    src: "/images/season/candy-cane-bow.png",
    width: 500,
    height: 500,
  },
  giftGold: {
    src: "/images/season/gift-gold-v2.png",
    width: 360,
    height: 382,
  },
  garlandBanner: {
    src: "/images/season/business-carousel-garland1.png",
    width: 1024,
    height: 191,
  },
} as const satisfies Record<string, SeasonOrnamentAsset>;

/** Maps each home section decor slot to a photo asset (no cartoon SVG fallback). */
export function seasonOrnamentAssetForVariant(
  variant: SeasonDecorVariant,
): SeasonOrnamentAsset | null {
  switch (variant) {
    case "wreath":
      return SEASON_ORNAMENT_ASSETS.wreath;
    case "bells":
      return SEASON_ORNAMENT_ASSETS.bells;
    case "bauble":
      return SEASON_ORNAMENT_ASSETS.candyCaneBow;
    case "candy-cane":
      return SEASON_ORNAMENT_ASSETS.ornamentRedGold;
    case "bow":
      return SEASON_ORNAMENT_ASSETS.giftGold;
    case "gingerbread":
      return SEASON_ORNAMENT_ASSETS.giftBox;
    case "fairy-lights":
      return null;
    default:
      return null;
  }
}

export type HeroDangleSpec = {
  asset: SeasonOrnamentAsset;
  /** Hanging twine length from the hero top edge (px). */
  stringPx: number;
  size: "sm" | "md" | "lg";
};

const HERO_DANGLE_POOL: SeasonOrnamentAsset[] = [
  SEASON_ORNAMENT_ASSETS.ornamentRedSilver,
  SEASON_ORNAMENT_ASSETS.ornamentRedGold,
  SEASON_ORNAMENT_ASSETS.bells,
];

const HERO_STRING_LENGTHS = [56, 92, 72] as const;

/** Three hero danglers per slide — order rotates so each slide feels different. */
export function heroDangleOrnamentsForSlide(slideIndex: number): HeroDangleSpec[] {
  const rotate = ((slideIndex % HERO_DANGLE_POOL.length) + HERO_DANGLE_POOL.length) % HERO_DANGLE_POOL.length;
  const ordered = [
    ...HERO_DANGLE_POOL.slice(rotate),
    ...HERO_DANGLE_POOL.slice(0, rotate),
  ];

  return ordered.map((asset, i) => ({
    asset,
    stringPx: HERO_STRING_LENGTHS[i] ?? 72,
    size:
      asset.src === SEASON_ORNAMENT_ASSETS.bells.src
        ? "md"
        : asset.width >= 120
          ? "lg"
          : "sm",
  }));
}