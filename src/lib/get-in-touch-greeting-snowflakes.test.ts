import { describe, expect, it } from "vitest";
import { GET_IN_TOUCH_GREETING_SNOWFLAKES } from "@/lib/get-in-touch-greeting-snowflakes";

describe("GET_IN_TOUCH_GREETING_SNOWFLAKES", () => {
  it("defines a small set of drift timings for the greeting card", () => {
    expect(GET_IN_TOUCH_GREETING_SNOWFLAKES.length).toBeGreaterThanOrEqual(3);
    for (const flake of GET_IN_TOUCH_GREETING_SNOWFLAKES) {
      expect(flake.durationSec).toBeGreaterThan(3);
      expect(flake.delaySec).toBeGreaterThanOrEqual(0);
      expect(flake.sizePx).toBeGreaterThanOrEqual(6);
    }
  });
});