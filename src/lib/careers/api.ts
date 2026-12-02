import { apiClient } from "@/lib/api-client";
import { buildCareerJobsQuery } from "./query";
import type {
  ApiResponse,
  CareerDepartment,
  CareerJob,
  CareerJobsResult,
  FetchCareerJobsParams
} from "./types";

export const CAREERS_DEPARTMENTS_PATH = "/careers/departments";
export const CAREERS_JOBS_PATH = "/careers/jobs";

export async function fetchCareerDepartments() {
  const { data } = await apiClient.get<ApiResponse<CareerDepartment[]>>(
    CAREERS_DEPARTMENTS_PATH
  );
  return data.data;
}

export async function fetchCareerJobs(params: FetchCareerJobsParams = {}) {
  const { data } = await apiClient.get<ApiResponse<CareerJobsResult>>(
    `${CAREERS_JOBS_PATH}${buildCareerJobsQuery(params)}`
  );
  return data.data;
}

export async function fetchCareerJobBySlug(slug: string) {
  const { data } = await apiClient.get<ApiResponse<CareerJob>>(
    `${CAREERS_JOBS_PATH}/${encodeURIComponent(slug)}`
  );
  return data.data;
}
