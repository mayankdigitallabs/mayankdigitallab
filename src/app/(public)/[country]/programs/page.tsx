import Link from "next/link";
import type { Metadata } from "next";
import { Card, CardContent } from "@/components/ui/card";
import { getPrograms } from "@/lib/data";
import { absoluteUrl, defaultRobots, metaTitleWithBrand, openGraphForPath } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string }>;
}): Promise<Metadata> {
  const { country } = await params;
  const path = `/${country}/programs`;
  const title = metaTitleWithBrand(`Digital Growth Programs in ${country.toUpperCase()}`);
  const description =
    "Browse tailored website, SEO, and conversion programs built for local businesses. Pick a structured roadmap aligned with your budget and goals.";

  return {
    title,
    description,
    robots: defaultRobots,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: openGraphForPath(path, title, description),
  };
}

export default async function ProgramsPage({ params }: { params: Promise<{ country: string }> }) {
  const { country: countryCode } = await params;
  const programs = await getPrograms(countryCode);

  return (
    <section className="section-shell pt-14">
      <h1 className="text-4xl font-semibold">Programs</h1>
      <p className="mt-2 text-sm text-slate-600">
        Personalised pathways for every stage, from primary confidence to senior mastery.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {programs.map((program) => (
          <Card key={program.id} className="card-shadow">
            <CardContent className="space-y-2 p-5">
              <h3 className="text-lg font-semibold">{program.title}</h3>
              <p className="text-sm text-slate-600">{program.summary}</p>
              <Link className="text-sm font-semibold text-slate-900" href={`/${countryCode}/programs/${program.slug}`}>
                Explore {" >"}
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-12 rounded-2xl bg-white/80 p-6 text-sm leading-7 text-slate-700 shadow-xl">
        <h2 className="text-2xl font-semibold text-slate-900">How Our Programs Create SEO Results</h2>
        <p className="mt-3">
          Every program is built around a real business objective, not vanity metrics. We begin with market intent
          research, review current keyword visibility, and identify pages that can generate qualified leads faster. From
          there, we map a practical execution timeline covering technical fixes, content planning, on-page SEO, and
          conversion improvements. This approach helps your website rank for intent-driven searches while also improving
          the quality of inquiries you receive.
        </p>
        <p className="mt-3">
          We also keep your team informed with clear milestones, reporting checkpoints, and next-step priorities. That
          means you always know what is being implemented, why it matters, and how it affects traffic and revenue. If
          your market changes, we adapt the roadmap with focused updates so growth does not stall.
        </p>
      </div>
    </section>
  );
}
