import { describe, expect, it } from "vitest";
import { isSeasonDesignEnabled } from "./season-design";

describe("isSeasonDesignEnabled", () => {
  it("returns false when unset", () => {
    expect(isSeasonDesignEnabled({})).toBe(false);
  });

  it("accepts truthy values on NEXT_PUBLIC_USERSEASONDESIGN", () => {
    expect(
      isSeasonDesignEnabled({ NEXT_PUBLIC_USERSEASONDESIGN: "true" }),
    ).toBe(true);
    expect(
      isSeasonDesignEnabled({ NEXT_PUBLIC_USERSEASONDESIGN: "YES" }),
    ).toBe(true);
    expect(
      isSeasonDesignEnabled({ NEXT_PUBLIC_USERSEASONDESIGN: "1" }),
    ).toBe(true);
  });

  it("accepts truthy values on USERSEASONDESIGN when public var is missing", () => {
    expect(isSeasonDesignEnabled({ USERSEASONDESIGN: "yes" })).toBe(true);
  });

  it("prefers NEXT_PUBLIC over server-only var", () => {
    expect(
      isSeasonDesignEnabled({
        NEXT_PUBLIC_USERSEASONDESIGN: "false",
        USERSEASONDESIGN: "true",
      }),
    ).toBe(false);
  });

  it("returns false for explicit off values", () => {
    expect(
      isSeasonDesignEnabled({ NEXT_PUBLIC_USERSEASONDESIGN: "false" }),
    ).toBe(false);
    expect(
      isSeasonDesignEnabled({ NEXT_PUBLIC_USERSEASONDESIGN: "no" }),
    ).toBe(false);
    expect(
      isSeasonDesignEnabled({ NEXT_PUBLIC_USERSEASONDESIGN: "0" }),
    ).toBe(false);
  });
});