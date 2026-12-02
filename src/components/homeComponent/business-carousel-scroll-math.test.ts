import { describe, expect, it } from "vitest";
import {
  activeIndexFromScrollProgress,
  clampIndex,
  scrollYForSlideIndex
} from "./business-carousel-scroll-math";

describe("clampIndex", () => {
  it("clamps to slide range", () => {
    expect(clampIndex(-1, 3)).toBe(0);
    expect(clampIndex(5, 3)).toBe(2);
    expect(clampIndex(1, 3)).toBe(1);
  });
});

describe("activeIndexFromScrollProgress", () => {
  it("returns 0 for a single slide", () => {
    expect(activeIndexFromScrollProgress(0.9, 1)).toBe(0);
  });

  it("maps progress to indices for multiple slides", () => {
    expect(activeIndexFromScrollProgress(0, 3)).toBe(0);
    expect(activeIndexFromScrollProgress(1, 3)).toBe(2);
    expect(activeIndexFromScrollProgress(0.5, 3)).toBe(1);
  });
});

describe("scrollYForSlideIndex", () => {
  it("interpolates between trigger start and end", () => {
    expect(scrollYForSlideIndex(0, 3, 100, 900)).toBe(100);
    expect(scrollYForSlideIndex(2, 3, 100, 900)).toBe(900);
    expect(scrollYForSlideIndex(1, 3, 100, 900)).toBe(500);
  });
});
