import { describe, expect, it } from "vitest";
import {
  SEASON_ORNAMENT_ASSETS,
  heroDangleOrnamentsForSlide,
  seasonOrnamentAssetForVariant,
} from "@/lib/season-ornament-assets";

describe("seasonOrnamentAssetForVariant", () => {
  it("resolves photo assets for primary decor variants", () => {
    expect(seasonOrnamentAssetForVariant("wreath")?.src).toBe(
      "/images/season/wreath-santa.png",
    );
    expect(seasonOrnamentAssetForVariant("bells")?.src).toBe(
      SEASON_ORNAMENT_ASSETS.bells.src,
    );
    expect(seasonOrnamentAssetForVariant("bauble")?.src).toBe(
      SEASON_ORNAMENT_ASSETS.candyCaneBow.src,
    );
    expect(seasonOrnamentAssetForVariant("gingerbread")?.src).toBe(
      SEASON_ORNAMENT_ASSETS.giftBox.src,
    );
    expect(seasonOrnamentAssetForVariant("bow")?.src).toBe(
      SEASON_ORNAMENT_ASSETS.giftGold.src,
    );
  });

  it("routes fairy-lights to the photo garland slot in the component", () => {
    expect(seasonOrnamentAssetForVariant("fairy-lights")).toBeNull();
  });

  it("returns three hero danglers per slide", () => {
    const slide0 = heroDangleOrnamentsForSlide(0);
    expect(slide0).toHaveLength(3);
    expect(slide0.map((d) => d.stringPx)).toEqual([56, 92, 72]);

    const slide1 = heroDangleOrnamentsForSlide(1);
    expect(slide1[0]?.asset.src).not.toBe(slide0[0]?.asset.src);
  });
});