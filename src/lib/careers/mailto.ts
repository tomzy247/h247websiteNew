import type { CareerJobView } from "./mappers";

export const CAREERS_APPLY_EMAIL = "careers@haul247.co";

export function buildCareerApplicationMailto(job: CareerJobView, roleUrl?: string) {
  const subject = `Application: ${job.title}`;
  const bodyLines = [
    "Hello Haul247 Careers Team,",
    "",
    `I would like to apply for the ${job.title} position.`,
    "",
    `Department: ${job.departmentName}`,
    `Location: ${job.location}`,
    `Employment Type: ${job.employmentType}`,
    `Experience: ${job.experience}`
  ];

  if (roleUrl) {
    bodyLines.push("", `Role link: ${roleUrl}`);
  }

  bodyLines.push(
    "",
    "Please find my CV attached.",
    "",
    "Best regards,",
    "[Your Name]",
    "[Your Phone Number]"
  );

  const params = new URLSearchParams({
    subject,
    body: bodyLines.join("\n")
  });

  return `mailto:${CAREERS_APPLY_EMAIL}?${params.toString()}`;
}
