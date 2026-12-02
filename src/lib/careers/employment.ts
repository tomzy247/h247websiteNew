import type { EmploymentFilter } from "./types";

const EMPLOYMENT_FILTER_TO_API: Record<
  Exclude<EmploymentFilter, "all">,
  string
> = {
  fulltime: "Full-Time",
  "part-time": "Part-Time"
};

export function employmentFilterToApi(filter: EmploymentFilter) {
  if (filter === "all") return undefined;
  return EMPLOYMENT_FILTER_TO_API[filter];
}
