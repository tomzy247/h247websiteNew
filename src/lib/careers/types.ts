export type CareerDepartment = {
  id: string;
  name: string;
  slug: string;
  description: string;
  open_jobs_count: number;
  created_at: string;
  updated_at: string;
};

export type CareerJobDepartmentRef = {
  id: string;
  name: string;
  slug: string;
};

export type CareerJob = {
  id: string;
  title: string;
  slug: string;
  department_id: string;
  department: CareerJobDepartmentRef;
  department_name: string;
  location: string;
  region: string;
  employment_type: string;
  experience_level: string;
  salary_min: number | null;
  salary_max: number | null;
  salary_currency: string;
  application_link: string | null;
  description: string;
  requirements: string[];
  status: string;
  posted_by: string | null;
  posted_by_name: string | null;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

export type CareerJobListItem = Pick<
  CareerJob,
  | "id"
  | "title"
  | "slug"
  | "employment_type"
  | "experience_level"
  | "department_id"
  | "department_name"
>;

export type CareerGroupedJobs = {
  department_name: string;
  jobs: CareerJobListItem[];
};

export type CareerJobsPagination = {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
};

export type CareerJobsResult = {
  jobs: CareerJobListItem[];
  grouped_jobs: CareerGroupedJobs[];
  pagination: CareerJobsPagination;
};

export type ApiResponse<T> = {
  status: boolean;
  message: string;
  data: T;
};

export type EmploymentFilter = "all" | "fulltime" | "part-time";

export type FetchCareerJobsParams = {
  per_page?: number;
  page?: number;
  department_id?: string;
  employment_type?: string;
  search?: string;
};
