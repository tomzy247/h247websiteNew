import type { FetchCareerJobsParams } from "./types";

export function buildCareerJobsQuery(params: FetchCareerJobsParams = {}) {
  const searchParams = new URLSearchParams();
  if (params.per_page) searchParams.set("per_page", String(params.per_page));
  if (params.page) searchParams.set("page", String(params.page));
  if (params.department_id) searchParams.set("department_id", params.department_id);
  if (params.employment_type) searchParams.set("employment_type", params.employment_type);
  if (params.search?.trim()) searchParams.set("search", params.search.trim());
  const query = searchParams.toString();
  return query ? `?${query}` : "";
}
