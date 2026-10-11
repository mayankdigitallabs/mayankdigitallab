import type { Metadata } from "next";
import { ProjectCard } from "@/components/ProjectCard";
import { PageBanner, BannerContactRight, BannerStatsRight } from "@/components/ui/PageBanner";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Portfolio | Digital Marketing Results",
  description:
    "Browse Mayank Digital Labs portfolio - real results for e-commerce, coaching, real estate & local businesses. SEO, Google Ads & web with measurable growth.",
  alternates: {
    canonical: "/portfolio"
  },
  openGraph: {
    title: "Portfolio | Mayank Digital Labs",
    description: "Case studies with measurable outcomes across websites, SEO, and paid media.",
    url: `${siteConfig.domain}/portfolio`,
    type: "website"
  }
};

const liveSites = [
  { name: "Suchbliss", url: "https://suchbliss.com/", display: "suchbliss.com" },
];

export default function PortfolioPage() {
  return (
    <div>
      <PageBanner
        image="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80"
        imageAlt="Mayank Digital Labs portfolio - case studies and results"
        label="OUR WORK"
        heading={
          <>
            Real results from<br />
            <span style={{ color: "#d4820a" }}>40+ brands</span>
            <br />
            worldwide.
          </>
        }
        subtitle="Case studies from startups, coaches, e-commerce, and local businesses. Websites, SEO systems, and ad campaigns that turn digital traffic into predictable growth."
        right={
          <BannerStatsRight stats={[
            { value: "40+", label: "Clients Served" },
            { value: "150+", label: "Projects Delivered" },
            { value: "12+", label: "Industries Covered" },
            { value: "12+", label: "Countries Reached" },
          ]} />
        }
      />

      <section className="pt-16 sm:pt-20">
        <Container>
          <SectionHeading
            eyebrow="Live Website"
            title="See it running, not just described"
            description="Browse a live site from our portfolio right here, or open it in a new tab."
          />
        </Container>
        {liveSites.map((site) => (
          <article key={site.url} className="mt-8 border-y border-slate-200 bg-white">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" aria-hidden="true" />
                <h3 className="font-heading text-lg font-bold text-ink-900">{site.name}</h3>
                <span className="font-mono text-xs text-slate-500">{site.display}</span>
              </div>
              <a
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-700"
              >
                Open Full Site in New Tab
              </a>
            </div>
            <iframe
              src={site.url}
              title={`${site.name} full website`}
              loading="lazy"
              sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
              referrerPolicy="no-referrer"
              className="block h-[90vh] min-h-[720px] w-full border-t border-slate-200 bg-white"
            />
            <p className="mx-auto max-w-7xl px-6 py-3 text-xs text-slate-500">
              If the site does not appear above, it blocks embedding. Use Open Full Site in New Tab.
            </p>
          </article>
        ))}
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Projects"
            title="Selected Mayank Digital Labs campaigns and buildouts"
            description="Each project includes services delivered and measurable outcomes."
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}

