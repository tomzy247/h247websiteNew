import { describe, expect, it } from "vitest";
import { employmentFilterToApi } from "./employment";

describe("employmentFilterToApi", () => {
  it("returns undefined for all", () => {
    expect(employmentFilterToApi("all")).toBeUndefined();
  });

  it("maps UI filters to API employment types", () => {
    expect(employmentFilterToApi("fulltime")).toBe("Full-Time");
    expect(employmentFilterToApi("part-time")).toBe("Part-Time");
  });
});
