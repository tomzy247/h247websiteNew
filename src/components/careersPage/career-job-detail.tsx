"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useMemo, type ReactNode } from "react";
import { AnimateBtn } from "@/components/animate-btn";
import type { CareerJobView } from "@/lib/careers/mappers";
import { isExternalApplicationLink } from "@/lib/careers/application";
import { buildCareerApplicationMailto } from "@/lib/careers/mailto";
import {
  descriptionToSafeHtml,
  requirementsToSafeHtml
} from "@/lib/careers/html";
import { notifyError, notifySuccess } from "@/lib/notify";

function BackArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
  );
}

function JobDetailSection({
  title,
  children
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-10 md:mt-12">
      <div className="bg-[#E8F4F8] px-5 py-4 md:px-6">
        <h2 className="text-lg font-medium text-haul-primary-heading md:text-xl">
          {title}
        </h2>
      </div>
      <div className="pt-6">{children}</div>
    </section>
  );
}

const richTextClassName =
  "career-job-rich-text max-w-5xl text-sm font-light leading-relaxed text-slate-700 md:text-[15px] [&_h2]:mb-3 [&_h2]:mt-6 [&_h2]:text-base [&_h2]:font-semibold [&_h2]:text-haul-primary-heading [&_h3]:mb-3 [&_h3]:mt-5 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-haul-primary-heading [&_li]:leading-relaxed [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-5 [&_p]:mb-4 [&_p:last-child]:mb-0 [&_strong]:font-semibold [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5";

function CareerJobRichText({ html }: { html: string }) {
  if (!html) return null;

  return (
    <div
      className={richTextClassName}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

type CareerJobDetailProps = {
  job: CareerJobView;
};

export function CareerJobDetail({ job }: CareerJobDetailProps) {
  const applyMailtoHref = useMemo(
    () => buildCareerApplicationMailto(job, `/careers/${job.slug}`),
    [job]
  );

  const externalApplicationLink = isExternalApplicationLink(job.applicationLink)
    ? job.applicationLink.trim()
    : null;

  const applyHref = externalApplicationLink ?? applyMailtoHref;

  const descriptionHtml = useMemo(
    () => descriptionToSafeHtml(job.description),
    [job.description]
  );

  const requirementsHtml = useMemo(
    () => requirementsToSafeHtml(job.requirements),
    [job.requirements]
  );

  const handleShare = useCallback(async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${job.title} — Haul247 Careers`,
          text: `Check out this role at Haul247: ${job.title}`,
          url
        });
        return;
      }
      await navigator.clipboard.writeText(url);
      notifySuccess("Job link copied to clipboard.");
    } catch {
      notifyError("Unable to share this job right now.");
    }
  }, [job.title]);

  return (
    <article className="bg-white pb-16 md:pb-20">
      <div className="relative h-[140px] w-full overflow-hidden md:h-[180px]">
        <Image
          src="/images/truck-request-modal-header.png"
          alt=""
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 pt-8 md:pt-10">
        <Link
          href="/careers#open-roles"
          className="inline-flex items-center gap-3 text-sm font-medium text-haul-primary-heading transition hover:opacity-80"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-haul-navy text-white">
            <BackArrowIcon />
          </span>
          Back
        </Link>

        <div className="mt-8 flex flex-col gap-6 md:mt-10 md:flex-row md:items-start md:justify-between">
          <div>
            <h1 className="text-3xl font-medium text-haul-primary-heading md:text-[45px] md:leading-tight">
              {job.title}
            </h1>
            <p className="mt-4 text-sm text-slate-600 md:text-base">
              {job.employmentType}
              <span className="mx-3 text-slate-400" aria-hidden>
                |
              </span>
              {job.location}
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-start gap-3 md:items-end">
            <AnimateBtn
              href={applyHref}
              {...(externalApplicationLink
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              borderColor="#21445B"
              color="#FFFFFF"
              hoverColor="#21445B"
              activeColor="#21445B"
              hoverBgColor="#FFFFFF"
              className="min-h-[44px] min-w-[140px] bg-haul-navy px-8"
            >
              Apply
            </AnimateBtn>
            <button
              type="button"
              onClick={() => {
                void handleShare();
              }}
              className="text-sm text-slate-500 transition hover:text-haul-primary-heading"
            >
              Share this Job
            </button>
          </div>
        </div>

        <JobDetailSection title="Job Description">
          <CareerJobRichText html={descriptionHtml} />
        </JobDetailSection>

        {requirementsHtml ? (
          <JobDetailSection title="Requirements">
            <CareerJobRichText html={requirementsHtml} />
          </JobDetailSection>
        ) : null}

        <JobDetailSection title="Salary Range">
          <p className="text-sm font-semibold text-haul-primary-heading md:text-base">
            {job.salaryRange}
          </p>
        </JobDetailSection>
      </div>
    </article>
  );
}
