import Link from "next/link";
import type { Metadata } from "next";
import { getBlogPosts } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { absoluteUrl, defaultRobots, metaTitleWithBrand, openGraphForPath } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string }>;
}): Promise<Metadata> {
  const { country } = await params;
  const path = `/${country}/blog`;
  const title = metaTitleWithBrand(`SEO and Website Growth Insights in ${country.toUpperCase()}`);
  const description =
    "Read practical guides on website strategy, search visibility, conversion optimization, and local marketing to help your business attract better leads.";

  return {
    title,
    description,
    robots: defaultRobots,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: openGraphForPath(path, title, description),
  };
}

export default async function BlogPage({ params }: { params: Promise<{ country: string }> }) {
  const { country: countryCode } = await params;
  const posts = await getBlogPosts(countryCode);

  return (
    <section className="section-shell pt-14">
      <h1 className="text-4xl font-semibold">Blog</h1>
      <p className="mt-2 text-sm text-slate-600">
        Digital marketing agency playbooks, SEO strategies, and conversion growth insights for Gurugram businesses.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <Card key={post.id} className="card-shadow">
            <CardContent className="space-y-2 p-5">
              <h3 className="text-lg font-semibold">{post.title}</h3>
              <p className="text-sm text-slate-600">{post.excerpt}</p>
              <Link className="text-sm font-semibold text-slate-900" href={`/${countryCode}/blog/${post.slug}`}>
                Read {" >"}
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-12 rounded-2xl bg-white/80 p-6 text-sm leading-7 text-slate-700 shadow-xl">
        <h2 className="text-2xl font-semibold text-slate-900">Practical SEO Knowledge for Business Owners</h2>
        <p className="mt-3">
          Our blog is written for decision makers who want clear, actionable guidance without jargon. Each article is
          focused on solving common growth challenges such as low local visibility, weak conversion rates, and
          inconsistent lead quality. We explain what to fix first, how to prioritize effort, and which metrics matter
          most for real business outcomes.
        </p>
        <p className="mt-3">
          You will also find implementation checklists that help teams execute quickly, whether work is handled
          internally or by an agency partner. As search algorithms and user behavior evolve, we keep this section
          updated with practical recommendations that maintain sustainable organic growth.
        </p>
      </div>
    </section>
  );
}
