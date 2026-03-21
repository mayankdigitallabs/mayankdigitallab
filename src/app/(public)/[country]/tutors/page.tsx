import type { Metadata } from "next";
import { getTutors } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { absoluteUrl, defaultRobots, metaTitleWithBrand, openGraphForPath } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string }>;
}): Promise<Metadata> {
  const { country } = await params;
  const path = `/${country}/tutors`;
  const title = metaTitleWithBrand(`Our Specialists and Team in ${country.toUpperCase()}`);
  const description =
    "Meet the specialists behind our execution team. Learn their expertise areas, working approach, and how each role contributes to better business outcomes.";

  return {
    title,
    description,
    robots: defaultRobots,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: openGraphForPath(path, title, description),
  };
}

export default async function TutorsPage({ params }: { params: Promise<{ country: string }> }) {
  const { country: countryCode } = await params;
  const tutors = await getTutors(countryCode);

  return (
    <section className="section-shell pt-14">
      <h1 className="text-4xl font-semibold">Our Tutors</h1>
      <p className="mt-2 text-sm text-slate-600">
        Qualified educators and specialists matched to each student&apos;s learning style.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tutors.map((tutor) => (
          <Card key={tutor.id} className="card-shadow">
            <CardContent className="space-y-3 p-5">
              <Avatar className="h-14 w-14">
                {tutor.photo_url ? <AvatarImage src={tutor.photo_url} alt={tutor.name} /> : null}
                <AvatarFallback>{tutor.name.slice(0, 2)}</AvatarFallback>
              </Avatar>
              <div>
                <h3 className="text-lg font-semibold">{tutor.name}</h3>
                <p className="text-sm text-slate-600">{tutor.bio}</p>
              </div>
              <p className="text-xs text-slate-500">
                Subjects: {(tutor.subjects ?? []).join(", ")}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-12 rounded-2xl bg-white/80 p-6 text-sm leading-7 text-slate-700 shadow-xl">
        <h2 className="text-2xl font-semibold text-slate-900">Specialist Team That Works on Outcomes</h2>
        <p className="mt-3">
          Our team combines expertise in technical SEO, content architecture, and conversion-led design. This mix is
          important because strong rankings alone are not enough if visitors do not convert. Each specialist contributes
          to a connected workflow where page quality, relevance signals, and user journey improvements are executed as a
          single growth system.
        </p>
        <p className="mt-3">
          We also emphasize communication and transparency. You receive clear reporting on implemented changes, observed
          impact, and next priorities. This allows your business to make confident decisions and scale results without
          relying on guesswork.
        </p>
      </div>
    </section>
  );
}
