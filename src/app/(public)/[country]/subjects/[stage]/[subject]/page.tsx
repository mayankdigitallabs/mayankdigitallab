import { getSubjectBySlug } from "@/lib/data";
import { MarkdownContent } from "@/components/markdown-content";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import type { Metadata } from "next";
import { absoluteUrl, defaultRobots, metaTitleWithBrand, openGraphForPath } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string; subject: string }>;
}): Promise<Metadata> {
  const { country, subject: subjectSlug } = await params;
  const subject = await getSubjectBySlug(country, subjectSlug);
  const path = `/${country}/subjects/${subject?.stage_key ?? "all"}/${subjectSlug}`;
  const title = metaTitleWithBrand(subject?.seo_title ?? subject?.title ?? "Service Details");
  const description =
    subject?.seo_desc ??
    "Detailed service page covering scope, workflow, outcomes, and what to expect before starting implementation.";
  return {
    title,
    description,
    robots: defaultRobots,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: openGraphForPath(path, title, description),
  };
}

export default async function SubjectDetail({
  params,
}: {
  params: Promise<{ country: string; stage: string; subject: string }>;
}) {
  const { country, subject: subjectSlug } = await params;
  const subject = await getSubjectBySlug(country, subjectSlug);

  if (!subject) {
    return (
      <section className="section-shell pt-14">
        <h1 className="text-3xl font-semibold">Subject not found</h1>
      </section>
    );
  }

  return (
    <section className="section-shell pt-14">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="text-sm font-semibold text-blue-600">{subject.stage_key}</p>
          <h1 className="mt-2 text-4xl font-semibold">{subject.title}</h1>
          <p className="mt-2 text-sm text-slate-600">{subject.seo_desc}</p>
          <div className="mt-6">
            <MarkdownContent content={subject.page_content} />
          </div>
        </div>
        <div className="glass rounded-3xl p-6">
          <h3 className="text-xl font-semibold">Ready to start?</h3>
          <p className="mt-2 text-sm text-slate-600">
            We&apos;ll build a personalised plan and match a tutor for {subject.title}.
          </p>
          <Button asChild className="mt-6 w-full">
            <Link href={`/${country}/contact`}>Book a Trial</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
