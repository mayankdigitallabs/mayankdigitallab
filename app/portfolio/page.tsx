import type { Metadata } from "next";
import Image from "next/image";
import { ProjectCard } from "@/components/ProjectCard";
import { PageBanner, BannerContactRight, BannerStatsRight } from "@/components/ui/PageBanner";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";
import { defaultOgImage, siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Portfolio | Digital Marketing Results",
  description:
    "Browse Mayank Digital Labs portfolio - real results for e-commerce, coaching, real estate & local businesses. SEO, Google Ads & web with measurable growth.",
  alternates: {
    canonical: "/portfolio"
  },
  openGraph: {
    images: [defaultOgImage],
    title: "Portfolio | Mayank Digital Labs",
    description: "Case studies with measurable outcomes across websites, SEO, and paid media.",
    url: `${siteConfig.domain}/portfolio`,
    type: "website"
  }
};

type LiveSite = {
  name: string;
  url?: string;
  display?: string;
  image?: string;
  imageAlt?: string;
  summary: string;
  sections: string[];
};

const liveSites: LiveSite[] = [
  {
    name: "Suchbliss",
    url: "https://suchbliss.com/",
    display: "suchbliss.com",
    image: "/portfolio/suchbliss-full.webp",
    imageAlt: "Full-page view of the Suchbliss website, a holistic yoga and strength program for women 35 and above",
    summary:
      "A holistic yoga and strength program for women 35+, built around the founder's years of expertise. The site walks a visitor from the first promise to a free-trial sign-up.",
    sections: [
      "Home: a clear promise, free-trial call to action, founder video and member stories",
      "Plans: four membership tiers with a free-trial entry point",
      "Events: a webinar registration page for women 35+",
      "Blogs and FAQs for first-time visitors",
      "Contact: one-tap WhatsApp and email options",
    ],
  },
  {
    name: "Excellent Students' Academy",
    summary:
      "A coaching institute website for Class 1 to 12 in Rohini, North-West Delhi, with its Lucknow branch. It leads with the institute's story and results, and every page pushes towards a free demo class.",
    sections: [
      "Home: programs by class, curated courses, faculty and a free demo class call to action",
      "Programs: Foundation, Middle School, Board Prep, Senior Secondary and Crash Courses, each with an enquire-on-WhatsApp button",
      "About: the founder's story, four teaching values and a timeline from 2015",
      "Faculty: a profile for every mentor with subjects, classes and years of experience",
      "Results published on the site: 500+ students mentored, 84% average board score and 100% pass rate for 2026",
      "Contact: quick callback form, WhatsApp enquiry form and a card for each branch (Rohini Sector 7, Rohini Sector 15, Lucknow Thakurganj)",
      "Gallery, study materials, time table, blog and FAQ sections",
    ],
  },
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
            description="A full-page view of a live site from our portfolio. Scroll through it here or open the real site."
          />
        </Container>
        {liveSites.map((site) => (
          <article key={site.name} className="mx-auto mt-10 grid max-w-6xl items-start gap-10 px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)]">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" aria-hidden="true" />
                <h3 className="font-heading text-3xl font-bold text-ink-900">{site.name}</h3>
                {site.display && <span className="font-mono text-xs text-slate-500">{site.display}</span>}
              </div>
              <p className="mt-4 text-base leading-relaxed text-slate-600">{site.summary}</p>
              <h4 className="mt-6 text-sm font-semibold uppercase tracking-widest text-slate-500">What the site covers</h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {site.sections.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              {site.url && (
                <a
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
                >
                  Visit Live Site
                </a>
              )}
            </div>

            {site.image && (
            <div className="overflow-hidden rounded-3xl border border-slate-300 bg-white shadow-xl">
              <div className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-100 px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" aria-hidden="true" />
                <span className="ml-3 truncate font-mono text-xs text-slate-500">{site.display ?? site.name}</span>
              </div>
              <div className="max-h-[720px] overflow-y-auto">
                <Image src={site.image} alt={site.imageAlt ?? site.name} width={370} height={2000} className="block h-auto w-full" />
              </div>
              <p className="border-t border-slate-200 bg-slate-50 px-4 py-2 text-center text-xs text-slate-500">
                Scroll inside the frame to see the full page
              </p>
            </div>
            )}
          </article>
        ))}
        {liveSites.filter((site) => site.url).map((site) => (
          <div key={`${site.url}-live`} className="mt-12 border-y border-slate-200 bg-white">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-3">
              <p className="font-heading text-lg font-bold text-ink-900">Browse the whole live site: {site.name}</p>
              <a
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full border border-brand-600 px-5 py-2 text-sm font-semibold text-brand-700 transition hover:bg-brand-50"
              >
                Open in New Tab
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
              If the site does not appear above, it blocks embedding. Use Open in New Tab.
            </p>
          </div>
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

