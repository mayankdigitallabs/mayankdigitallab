import { getProgramBySlug } from "@/lib/data";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import type { Metadata } from "next";
import { absoluteUrl, defaultRobots, metaTitleWithBrand, openGraphForPath } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string; slug: string }>;
}): Promise<Metadata> {
  const { country, slug } = await params;
  const program = await getProgramBySlug(country, slug);
  const path = `/${country}/programs/${slug}`;
  const title = metaTitleWithBrand(program?.title ?? `Program in ${country.toUpperCase()}`);
  const description =
    program?.summary ??
    "Detailed service program for growth-focused businesses with clear deliverables, milestones, and outcomes.";

  return {
    title,
    description,
    robots: defaultRobots,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: openGraphForPath(path, title, description),
  };
}

export default async function ProgramDetail({
  params,
}: {
  params: Promise<{ country: string; slug: string }>;
}) {
  const { country, slug } = await params;
  const program = await getProgramBySlug(country, slug);

  if (!program) {
    return (
      <section className="section-shell pt-14">
        <h1 className="text-3xl font-semibold">Program not found</h1>
      </section>
    );
  }

  return (
    <section className="section-shell pt-14">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="text-sm font-semibold text-blue-600">Program</p>
          <h1 className="mt-2 text-4xl font-semibold">{program.title}</h1>
          <p className="mt-3 text-sm text-slate-600">{program.summary}</p>
          <ul className="mt-6 space-y-2 text-sm text-slate-600">
            {(program.features ?? []).map((feature) => (
              <li key={feature}>- {feature}</li>
            ))}
          </ul>
        </div>
        <div className="glass rounded-3xl p-6">
          <h3 className="text-xl font-semibold">Book a trial session</h3>
          <p className="mt-2 text-sm text-slate-600">
            We&apos;ll match the right tutor and plan for {program.title}.
          </p>
          <Button asChild className="mt-6 w-full">
            <Link href={`/${country}/contact`}>Book a Trial</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
