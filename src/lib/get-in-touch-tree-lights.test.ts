import { describe, expect, it } from "vitest";
import {
  GET_IN_TOUCH_TREE_IMAGE,
  GET_IN_TOUCH_TREE_LIGHTS,
} from "@/lib/get-in-touch-tree-lights";

describe("GET_IN_TOUCH_TREE_IMAGE", () => {
  it("uses the season panel illustration", () => {
    expect(GET_IN_TOUCH_TREE_IMAGE.src).toBe("/images/season/user44.svg");
    expect(GET_IN_TOUCH_TREE_IMAGE.width / GET_IN_TOUCH_TREE_IMAGE.height).toBeCloseTo(
      374 / 468,
      5,
    );
  });
});

describe("GET_IN_TOUCH_TREE_LIGHTS", () => {
  it("defines staggered spark positions on the tree frame", () => {
    expect(GET_IN_TOUCH_TREE_LIGHTS.length).toBeGreaterThanOrEqual(20);
    for (const light of GET_IN_TOUCH_TREE_LIGHTS) {
      expect(light.x).toBeGreaterThanOrEqual(0);
      expect(light.x).toBeLessThanOrEqual(100);
      expect(light.y).toBeGreaterThanOrEqual(0);
      expect(light.y).toBeLessThanOrEqual(100);
      expect(light.durationSec).toBeGreaterThan(1.5);
      expect(light.delaySec).toBeGreaterThanOrEqual(0);
    }
  });
});