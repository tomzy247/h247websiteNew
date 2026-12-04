import { describe, expect, it } from "vitest";
import { GET_IN_TOUCH_SEASON_GREETING } from "@/lib/get-in-touch-season-greeting";

describe("GET_IN_TOUCH_SEASON_GREETING", () => {
  it("provides copy for the get-in-touch season panel", () => {
    expect(GET_IN_TOUCH_SEASON_GREETING.title.length).toBeGreaterThan(8);
    expect(GET_IN_TOUCH_SEASON_GREETING.signoff).toContain("Haul247");
  });
});