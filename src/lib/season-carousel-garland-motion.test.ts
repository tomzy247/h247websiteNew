import { describe, expect, it } from "vitest";
import {
  SEASON_CAROUSEL_GARLAND_PARALLAX,
  garlandShiftPx,
} from "@/lib/season-carousel-garland-motion";

describe("garlandShiftPx", () => {
  it("scales track movement by the parallax ratio", () => {
    expect(garlandShiftPx(-500)).toBe(-500 * SEASON_CAROUSEL_GARLAND_PARALLAX);
    expect(garlandShiftPx(0)).toBe(0);
  });
});