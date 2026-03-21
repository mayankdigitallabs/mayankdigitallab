import Link from "next/link";
import type { Metadata } from "next";
import { Card, CardContent } from "@/components/ui/card";
import { getSubjectsByStage, getStages } from "@/lib/data";
import { absoluteUrl, defaultRobots, metaTitleWithBrand, openGraphForPath } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string; stage: string }>;
}): Promise<Metadata> {
  const { country, stage } = await params;
  const path = `/${country}/subjects/${stage}`;
  const title = metaTitleWithBrand(`${stage.toUpperCase()} Services in ${country.toUpperCase()}`);
  const description =
    "Review focused service options in this category with clear outcomes, execution approach, and next-step recommendations for sustainable lead growth.";

  return {
    title,
    description,
    robots: defaultRobots,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: openGraphForPath(path, title, description),
  };
}

export default async function StageSubjectsPage({
  params,
}: {
  params: Promise<{ country: string; stage: string }>;
}) {
  const { country: countryCode, stage: stageKey } = await params;
  const [subjects, stages] = await Promise.all([
    getSubjectsByStage(countryCode, stageKey),
    getStages(countryCode),
  ]);

  const stage = stages.find((item) => item.stage_key === stageKey);

  return (
    <section className="section-shell pt-14">
      <h1 className="text-4xl font-semibold">{stage?.title ?? "Subjects"}</h1>
      <p className="mt-2 text-sm text-slate-600">
        Browse all subjects for this stage in {countryCode.toUpperCase()}.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {subjects.map((subject) => (
          <Card key={subject.id} className="card-shadow">
            <CardContent className="space-y-2 p-5">
              <h3 className="text-lg font-semibold">{subject.title}</h3>
              <p className="text-sm text-slate-600">{subject.seo_desc}</p>
              <Link className="text-sm font-semibold text-slate-900" href={`/${countryCode}/subjects/${stageKey}/${subject.slug}`}>
                Explore {" >"}
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-12 rounded-2xl bg-white/80 p-6 text-sm leading-7 text-slate-700 shadow-xl">
        <h2 className="text-2xl font-semibold text-slate-900">Execution Approach for This Service Stage</h2>
        <p className="mt-3">
          This stage focuses on aligning your website structure, on-page signals, and local relevance so search engines
          can understand your business clearly. We prioritize high-intent pages, strengthen internal linking pathways,
          and ensure each page has a clear conversion objective. The goal is to improve both rankings and lead quality.
        </p>
        <p className="mt-3">
          As data improves, we refine the strategy with performance insights, query-level adjustments, and content
          expansion opportunities. This keeps your growth process consistent and avoids sudden drops caused by ad-hoc
          changes. The result is a stable SEO foundation that can support long-term demand generation.
        </p>
      </div>
    </section>
  );
}
