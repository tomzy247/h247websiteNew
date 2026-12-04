import { describe, expect, it } from "vitest";
import {
  HERO_ORNAMENT_CLUSTER,
  HERO_ORNAMENT_SWING_PIECES,
} from "@/lib/hero-ornament-sprite";

describe("HERO_ORNAMENT_SWING_PIECES", () => {
  it("lays out individual baubles within the cluster bounds", () => {
    expect(HERO_ORNAMENT_SWING_PIECES).toHaveLength(4);
    for (const p of HERO_ORNAMENT_SWING_PIECES) {
      expect(p.x + p.w).toBeLessThanOrEqual(1.01);
      expect(p.y + p.h).toBeLessThanOrEqual(1.01);
      expect(p.src.startsWith("/images/season/hero-balls/")).toBe(true);
    }
    expect(HERO_ORNAMENT_CLUSTER.width).toBe(320);
    const [first, second, third, fourth] = HERO_ORNAMENT_SWING_PIECES;
    expect(first.hangerLengthRatio).toBeGreaterThan(second.hangerLengthRatio);
    expect(second.hangerLengthRatio).toBeGreaterThan(third.hangerLengthRatio);
    expect(fourth.hangerLengthRatio).toBeGreaterThan(third.hangerLengthRatio);
    expect(fourth.hangerLengthRatio).toBeGreaterThan(second.hangerLengthRatio);
    expect(first.hangerLengthRatio).toBeGreaterThan(fourth.hangerLengthRatio);
  });
});