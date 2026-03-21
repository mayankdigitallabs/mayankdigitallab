import Link from "next/link";
import type { Metadata } from "next";
import { Card, CardContent } from "@/components/ui/card";
import { getExams } from "@/lib/data";
import { absoluteUrl, defaultRobots, metaTitleWithBrand, openGraphForPath } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string }>;
}): Promise<Metadata> {
  const { country } = await params;
  const path = `/${country}/exam-prep`;
  const title = metaTitleWithBrand(`Advanced SEO Solutions in ${country.toUpperCase()}`);
  const description =
    "Discover advanced service tracks designed for ranking growth, better engagement, and stronger conversions with strategic planning and execution support.";

  return {
    title,
    description,
    robots: defaultRobots,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: openGraphForPath(path, title, description),
  };
}

export default async function ExamPrepPage({ params }: { params: Promise<{ country: string }> }) {
  const { country: countryCode } = await params;
  const exams = await getExams(countryCode);

  return (
    <section className="section-shell pt-14">
      <h1 className="text-4xl font-semibold">Advanced Digital Marketing Solutions</h1>
      <p className="mt-2 text-sm text-slate-600">
        Strategic growth tracks for businesses that need stronger rankings, better traffic quality, and higher lead conversion.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {exams.map((exam) => (
          <Card key={exam.id} className="card-shadow">
            <CardContent className="space-y-2 p-5">
              <h3 className="text-lg font-semibold">{exam.title}</h3>
              <p className="text-sm text-slate-600">{exam.description}</p>
              <Link className="text-sm font-semibold text-slate-900" href={`/${countryCode}/exam-prep/${exam.slug}`}>
                Explore Growth Track {" >"}
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-12 rounded-2xl bg-white/80 p-6 text-sm leading-7 text-slate-700 shadow-xl">
        <h2 className="text-2xl font-semibold text-slate-900">Advanced SEO Solutions for Competitive Niches</h2>
        <p className="mt-3">
          Competitive markets require deeper execution than basic optimization. Our advanced tracks cover structured
          technical analysis, content gap strategy, and conversion-focused page enhancement to help you outperform
          stronger domains. We assess where authority is missing, which pages should be expanded, and how to align user
          intent with business-ready calls to action.
        </p>
        <p className="mt-3">
          This process is designed to reduce wasted effort by focusing on initiatives that can move rankings and
          inquiries together. By combining technical clarity, relevant content signals, and better UX flow, businesses
          can build stronger organic momentum that remains resilient over algorithm updates.
        </p>
      </div>
    </section>
  );
}
