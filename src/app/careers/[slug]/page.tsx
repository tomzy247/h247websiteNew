import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CareerJobDetail } from "@/components/careersPage/career-job-detail";
import { fetchCareerJobBySlug } from "@/lib/careers/api";
import { mapCareerJobToView, type CareerJobView } from "@/lib/careers/mappers";

type CareerJobPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params
}: CareerJobPageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const job = await fetchCareerJobBySlug(slug);
    return {
      title: `${job.title} — Careers`,
      description: job.description,
      alternates: { canonical: `/careers/${job.slug}` },
      openGraph: {
        title: `${job.title} — Careers at Haul247`,
        description: job.description,
        url: `/careers/${job.slug}`
      }
    };
  } catch {
    return { title: "Role Not Found" };
  }
}

async function loadCareerJobView(slug: string): Promise<CareerJobView> {
  try {
    const job = await fetchCareerJobBySlug(slug);
    return mapCareerJobToView(job);
  } catch {
    notFound();
  }
}

export default async function CareerJobPage({ params }: CareerJobPageProps) {
  const { slug } = await params;
  const job = await loadCareerJobView(slug);

  return (
    <main>
      <CareerJobDetail job={job} />
    </main>
  );
}
