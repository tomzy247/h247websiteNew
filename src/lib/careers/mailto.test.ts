import { describe, expect, it } from "vitest";
import { buildCareerApplicationMailto, CAREERS_APPLY_EMAIL } from "./mailto";
import type { CareerJobView } from "./mappers";

const sampleJob: CareerJobView = {
  id: "job-1",
  slug: "senior-backend-engineer",
  title: "Senior Backend Engineer",
  employmentType: "Full-Time",
  experience: "Senior (5yrs Experience)",
  location: "Lagos / Hybrid",
  description: "Build APIs",
  requirements: ["PHP"],
  salaryRange: "NGN 500,000 - NGN 800,000",
  applicationLink: null,
  departmentName: "Engineering"
};

function parseMailto(mailto: string) {
  const [, query = ""] = mailto.split("?");
  const params = new URLSearchParams(query);
  return {
    subject: params.get("subject"),
    body: params.get("body")
  };
}

describe("buildCareerApplicationMailto", () => {
  it("prefills careers inbox, subject, and application body", () => {
    const mailto = buildCareerApplicationMailto(sampleJob);
    expect(mailto.startsWith(`mailto:${CAREERS_APPLY_EMAIL}?`)).toBe(true);
    const { subject, body } = parseMailto(mailto);
    expect(subject).toBe("Application: Senior Backend Engineer");
    expect(body).toContain("Department: Engineering");
    expect(body).toContain(
      "I would like to apply for the Senior Backend Engineer position."
    );
  });

  it("includes the role link when provided", () => {
    const mailto = buildCareerApplicationMailto(
      sampleJob,
      "https://haul247.co/careers/senior-backend-engineer"
    );
    const { body } = parseMailto(mailto);
    expect(body).toContain(
      "Role link: https://haul247.co/careers/senior-backend-engineer"
    );
  });
});
