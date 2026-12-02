import { buildCareerApplicationMailto } from "./mailto";
import type { CareerJobView } from "./mappers";

export function isExternalApplicationLink(
  link: string | null | undefined
): link is string {
  if (!link?.trim()) return false;

  try {
    const { protocol } = new URL(link.trim());
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
}

export type CareerApplyTarget =
  | { type: "external"; href: string }
  | { type: "mailto"; href: string };

export function resolveCareerApplyTarget(
  job: CareerJobView,
  rolePath: string
): CareerApplyTarget {
  if (isExternalApplicationLink(job.applicationLink)) {
    return { type: "external", href: job.applicationLink.trim() };
  }

  return {
    type: "mailto",
    href: buildCareerApplicationMailto(job, rolePath)
  };
}
