import { describe, expect, it } from "vitest";
import {
  pendulumAngleWithFriction,
  pendulumAngularVelocityWithFriction,
  pendulumTimePaddingForZeroAngle,
} from "@/lib/pendulum-friction";

describe("pendulumAngleWithFriction", () => {
  it("starts from the bottom after time padding (Jay Byte kick)", () => {
    const tPad = pendulumTimePaddingForZeroAngle(0.04, 1, 0.22);
    const atBottom = pendulumAngleWithFriction(tPad, 0.2, 0.04, 1, 0.22);
    expect(Math.abs(atBottom)).toBeLessThan(0.02);
  });

  it("swings after the padding offset", () => {
    const tPad = pendulumTimePaddingForZeroAngle(0.04, 1, 0.22);
    const midSwing = pendulumAngleWithFriction(tPad + 0.6, 0.2, 0.04, 1, 0.22);
    expect(Math.abs(midSwing)).toBeGreaterThan(0.01);
  });

  it("returns positive time padding for hero ornament defaults", () => {
    const padding = pendulumTimePaddingForZeroAngle(0.035, 1, 0.24);
    expect(padding).toBeGreaterThan(0);
    expect(Number.isFinite(padding)).toBe(true);
  });

  it("exposes angular velocity for settle detection", () => {
    const v = pendulumAngularVelocityWithFriction(5, 0.1, 0.034, 1, 0.24);
    expect(Number.isFinite(v)).toBe(true);
  });
});