import { describe, expect, it } from "vitest";
import { buildCareerJobsQuery } from "./query";

describe("buildCareerJobsQuery", () => {
  it("builds query params for department, employment, and search filters", () => {
    const query = buildCareerJobsQuery({
      per_page: 10,
      department_id: "dept-1",
      employment_type: "Full-Time",
      search: "backend engineer"
    });

    expect(query).toContain("per_page=10");
    expect(query).toContain("department_id=dept-1");
    expect(query).toContain("employment_type=Full-Time");
    expect(query).toContain("search=backend+engineer");
  });

  it("returns an empty string when no params are provided", () => {
    expect(buildCareerJobsQuery()).toBe("");
  });
});
