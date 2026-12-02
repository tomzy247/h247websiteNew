import type { CareerJob, CareerJobListItem } from "./types";

export type CareerJobView = {
  id: string;
  slug: string;
  title: string;
  employmentType: string;
  experience: string;
  location: string;
  description: string;
  requirements: string[];
  salaryRange: string;
  applicationLink: string | null;
  departmentName: string;
};

function formatAmount(currency: string, amount: number) {
  return `${currency} ${amount.toLocaleString("en-NG")}`;
}

export function formatSalaryRange(
  job: Pick<CareerJob, "salary_currency" | "salary_min" | "salary_max">
) {
  const { salary_currency: currency, salary_min: min, salary_max: max } = job;

  if (min == null && max == null) {
    return "Not specified";
  }
  if (min != null && max != null) {
    return `${formatAmount(currency, min)} - ${formatAmount(currency, max)}`;
  }
  if (min != null) {
    return `From ${formatAmount(currency, min)}`;
  }
  return `Up to ${formatAmount(currency, max as number)}`;
}

export function mapCareerJobToView(job: CareerJob): CareerJobView {
  return {
    id: job.id,
    slug: job.slug,
    title: job.title,
    employmentType: job.employment_type,
    experience: job.experience_level,
    location: job.location,
    description: job.description,
    requirements: job.requirements,
    salaryRange: formatSalaryRange(job),
    applicationLink: job.application_link,
    departmentName: job.department_name
  };
}

export function mapCareerJobListItem(job: CareerJobListItem) {
  return {
    id: job.id,
    slug: job.slug,
    title: job.title,
    employmentType: job.employment_type,
    experience: job.experience_level
  };
}
