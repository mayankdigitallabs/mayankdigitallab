import { getExamBySlug } from "@/lib/data";
import { MarkdownContent } from "@/components/markdown-content";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import type { Metadata } from "next";
import { absoluteUrl, defaultRobots, metaTitleWithBrand, openGraphForPath } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string; exam: string }>;
}): Promise<Metadata> {
  const { country, exam: examSlug } = await params;
  const exam = await getExamBySlug(country, examSlug);
  const path = `/${country}/exam-prep/${examSlug}`;
  const title = metaTitleWithBrand(exam?.title ?? "Advanced Service Details");
  const description =
    exam?.description ??
    "In-depth service page outlining milestones, deliverables, and implementation priorities for measurable growth.";
  return {
    title,
    description,
    robots: defaultRobots,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: openGraphForPath(path, title, description),
  };
}

export default async function ExamDetail({
  params,
}: {
  params: Promise<{ country: string; exam: string }>;
}) {
  const { country, exam: examSlug } = await params;
  const exam = await getExamBySlug(country, examSlug);

  if (!exam) {
    return (
      <section className="section-shell pt-14">
        <h1 className="text-3xl font-semibold">Exam not found</h1>
      </section>
    );
  }

  return (
    <section className="section-shell pt-14">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="text-sm font-semibold text-blue-600">Exam Prep</p>
          <h1 className="mt-2 text-4xl font-semibold">{exam.title}</h1>
          <p className="mt-2 text-sm text-slate-600">{exam.description}</p>
          <div className="mt-6">
            <MarkdownContent content={exam.page_content} />
          </div>
        </div>
        <div className="glass rounded-3xl p-6">
          <h3 className="text-xl font-semibold">Ready for exam success?</h3>
          <p className="mt-2 text-sm text-slate-600">
            We&apos;ll design a personalised revision plan and mock exam schedule.
          </p>
          <Button asChild className="mt-6 w-full">
            <Link href={`/${country}/contact`}>Book a Trial</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
