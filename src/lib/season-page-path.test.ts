import { describe, expect, it } from "vitest";
import {
  flakeParallaxOffset,
  isMarketingHomePath,
  SEASON_SUBTLE_SNOWFLAKES,
  shouldShowSubtleSeasonPageDecor,
} from "@/lib/season-page-path";

describe("season page paths", () => {
  it("treats only / as the marketing home", () => {
    expect(isMarketingHomePath("/")).toBe(true);
    expect(isMarketingHomePath("/about")).toBe(false);
    expect(isMarketingHomePath("/solutions/haulage")).toBe(false);
  });

  it("enables subtle decor off home when season is on", () => {
    expect(shouldShowSubtleSeasonPageDecor("/", true)).toBe(false);
    expect(shouldShowSubtleSeasonPageDecor("/careers", true)).toBe(true);
    expect(shouldShowSubtleSeasonPageDecor("/about", false)).toBe(false);
  });

  it("defines a snowflake set for inner pages", () => {
    expect(SEASON_SUBTLE_SNOWFLAKES.length).toBeGreaterThanOrEqual(14);
    for (const flake of SEASON_SUBTLE_SNOWFLAKES) {
      expect(flake.durationSec).toBeGreaterThanOrEqual(16);
      expect(flake.durationSec).toBeLessThanOrEqual(26);
    }
  });

  it("offsets flakes slightly from pointer position", () => {
    const flake = SEASON_SUBTLE_SNOWFLAKES[0];
    const center = flakeParallaxOffset(flake, 500, 400, 1000, 800);
    expect(Math.abs(center.x)).toBeLessThan(12);
    expect(Math.abs(center.y)).toBeLessThan(8);
  });
});