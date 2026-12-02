"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { HaulFadeUp } from "@/components/haul-fade-up";
import { getAxiosErrorMessage } from "@/lib/api-client";
import { fetchCareerJobs } from "@/lib/careers/api";
import { employmentFilterToApi } from "@/lib/careers/employment";
import { mapCareerJobListItem } from "@/lib/careers/mappers";
import type {
  CareerDepartment,
  CareerGroupedJobs,
  EmploymentFilter
} from "@/lib/careers/types";

function FilterIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M4 6h16M7 12h10M10 18h4" />
    </svg>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

const employmentOptions: { value: EmploymentFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "fulltime", label: "Fulltime" },
  { value: "part-time", label: "Part time" }
];

const ALL_DEPARTMENTS = "all";

type JobGroupSectionProps = {
  group: CareerGroupedJobs;
};

function JobGroupSection({ group }: JobGroupSectionProps) {
  const jobs = group.jobs.map(mapCareerJobListItem);

  return (
    <section className="bg-white pb-8 md:pb-10">
      <HaulFadeUp as="div" className="border-b border-slate-200 pb-8">
        <h2 className="text-2xl font-medium text-[#1C4863] md:text-[26px]">
          {group.department_name} Roles
        </h2>
      </HaulFadeUp>

      <ul className="divide-y divide-slate-200">
        {jobs.map((job, index) => (
          <HaulFadeUp as="li" key={job.id} delayStep={index === 0 ? 1 : 2}>
            <div className="grid grid-cols-1 gap-4 py-8 md:grid-cols-[1.4fr_0.9fr_1.2fr_auto] md:items-center md:gap-6">
              <p className="text-base font-light text-[#1C4863] md:text-[17px]">
                {job.title}
              </p>
              <p className="text-base font-light text-[#1C4863] md:text-[17px]">{job.employmentType}</p>
              <p className="text-base font-light text-[#1C4863] md:text-[17px]">{job.experience}</p>
              <Link
                href={`/careers/${job.slug}`}
                className="inline-flex min-h-[44px] w-fit items-center justify-center gap-2 border border-haul-primary-heading px-6 py-2.5 text-sm font-medium text-haul-primary-heading transition hover:bg-haul-primary-heading hover:text-white"
              >
                View Details
                <ArrowRightIcon />
              </Link>
            </div>
          </HaulFadeUp>
        ))}
      </ul>
    </section>
  );
}

type CareerRoleListingsProps = {
  departments: CareerDepartment[];
};

export function CareerRoleListings({ departments }: CareerRoleListingsProps) {
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState(ALL_DEPARTMENTS);
  const [employmentFilter, setEmploymentFilter] = useState<EmploymentFilter>("all");
  const [groupedJobs, setGroupedJobs] = useState<CareerGroupedJobs[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setSearch(searchInput.trim());
    }, 300);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  const loadJobs = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchCareerJobs({
        per_page: 50,
        department_id:
          departmentFilter === ALL_DEPARTMENTS ? undefined : departmentFilter,
        employment_type: employmentFilterToApi(employmentFilter),
        search: search || undefined
      });
      setGroupedJobs(result.grouped_jobs);
    } catch (err) {
      setGroupedJobs([]);
      setError(getAxiosErrorMessage(err, "Unable to load roles right now."));
    } finally {
      setLoading(false);
    }
  }, [departmentFilter, employmentFilter, search]);

  useEffect(() => {
    void loadJobs();
  }, [loadJobs]);

  return (
    <div className="mx-auto w-full max-w-7xl px-6 relative">
      <div className="mb-8 hidden border-b border-slate-200 pb-8">
        <label className="grid max-w-xl gap-2">
          <span className="text-sm text-haul-primary-heading">Search roles</span>
          <input
            type="search"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="e.g. backend engineer"
            className="w-full border border-slate-300 bg-transparent py-2.5 text-sm text-haul-primary-heading outline-none transition focus:border-haul-navy placeholder:text-slate-400"
          />
        </label>
      </div>

      <HaulFadeUp
        as="div"
        className="mb-3 lg:mb-10 flex flex-col justify-end gap-4 pb-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5 lg:absolute lg:right-6 lg:top-0 z-10"
      >
        <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[13.57px] border border-slate-300 px-4 py-2 text-sm text-haul-primary-heading">
          <FilterIcon className="shrink-0 text-haul-primary-heading" />
          <span className="whitespace-nowrap">Filter by:</span>
          <select
            value={departmentFilter}
            onChange={(event) => setDepartmentFilter(event.target.value)}
            className="cursor-pointer appearance-none bg-transparent pr-5 font-semibold text-haul-primary-heading outline-none"
            aria-label="Filter roles by department"
          >
            <option value={ALL_DEPARTMENTS}>All departments</option>
            {departments.map((department) => (
              <option key={department.id} value={department.id}>
                {department.name}
              </option>
            ))}
          </select>
          <span className="-ml-3 text-haul-primary-heading" aria-hidden>
            ▾
          </span>
        </label>

        <label className="hidden inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[13.57px] border border-slate-300 px-4 py-2 text-sm text-haul-primary-heading">
          <FilterIcon className="shrink-0 text-haul-primary-heading" />
          <span className="whitespace-nowrap">Employment:</span>
          <select
            value={employmentFilter}
            onChange={(event) =>
              setEmploymentFilter(event.target.value as EmploymentFilter)
            }
            className="cursor-pointer appearance-none bg-transparent pr-5 font-semibold text-haul-primary-heading outline-none"
            aria-label="Filter roles by employment type"
          >
            {employmentOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <span className="-ml-3 text-haul-primary-heading" aria-hidden>
            ▾
          </span>
        </label>
      </HaulFadeUp>

      {loading ? (
        <p className="py-10 text-sm text-slate-600">Loading roles…</p>
      ) : error ? (
        <p className="py-10 text-sm text-red-600">{error}</p>
      ) : groupedJobs.length === 0 ? (
        <p className="py-10 text-sm text-slate-600">
          No roles match this filter right now.
        </p>
      ) : (
        groupedJobs.map((group) => (
          <JobGroupSection key={group.department_name} group={group} />
        ))
      )}
    </div>
  );
}
