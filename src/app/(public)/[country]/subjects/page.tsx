import Link from "next/link";
import type { Metadata } from "next";
import { Card, CardContent } from "@/components/ui/card";
import { getStages, getSubjects } from "@/lib/data";
import { absoluteUrl, defaultRobots, metaTitleWithBrand, openGraphForPath } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string }>;
}): Promise<Metadata> {
  const { country } = await params;
  const path = `/${country}/subjects`;
  const title = metaTitleWithBrand(`Service Categories in ${country.toUpperCase()}`);
  const description =
    "Explore all service categories and specialties to find the right digital strategy for your business goals, market segment, and current growth stage.";

  return {
    title,
    description,
    robots: defaultRobots,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: openGraphForPath(path, title, description),
  };
}

export default async function SubjectsPage({ params }: { params: Promise<{ country: string }> }) {
  const { country: countryCode } = await params;
  const [stages, subjects] = await Promise.all([
    getStages(countryCode),
    getSubjects(countryCode),
  ]);

  return (
    <section className="section-shell pt-14">
      <h1 className="text-4xl font-semibold">Subjects</h1>
      <p className="mt-2 text-sm text-slate-600">
        Explore subjects by stage. Every subject is aligned to local curricula and exams.
      </p>

      <div className="mt-10 grid gap-8">
        {stages.map((stage) => {
          const stageSubjects = subjects.filter((subject) => subject.stage_key === stage.stage_key);
          return (
            <div key={stage.id}>
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold">{stage.title}</h2>
                <Link className="text-sm font-semibold text-blue-600" href={`/${countryCode}/subjects/${stage.stage_key}`}>
                  View all
                </Link>
              </div>
              <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {stageSubjects.slice(0, 6).map((subject) => (
                  <Card key={subject.id} className="card-shadow">
                    <CardContent className="space-y-2 p-5">
                      <h3 className="text-lg font-semibold">{subject.title}</h3>
                      <p className="text-sm text-slate-600">{subject.seo_desc}</p>
                      <Link className="text-sm font-semibold text-slate-900" href={`/${countryCode}/subjects/${stage.stage_key}/${subject.slug}`}>
                        Explore {" >"}
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-12 rounded-2xl bg-white/80 p-6 text-sm leading-7 text-slate-700 shadow-xl">
        <h2 className="text-2xl font-semibold text-slate-900">Choose Services by Business Stage</h2>
        <p className="mt-3">
          Service requirements are different for a new business, a growing local brand, and an established company
          expanding into new locations. This page helps you navigate those needs in a structured way so you can avoid
          generic marketing plans that miss your priorities. Each service category is grouped by stage to make planning
          simpler and execution more focused.
        </p>
        <p className="mt-3">
          When you explore a category, you will find practical options that combine technical work, on-page
          optimization, and user experience improvements. This stage-based framework helps you allocate budget where it
          can produce measurable results first, then scale into broader growth initiatives with confidence.
        </p>
      </div>
    </section>
  );
}
