import type { Metadata } from "next";
import Image from "next/image";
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

type ShowcaseSite = {
  name: string;
  category: string;
  tagline: string;
  summary: string;
  url?: string;
  display?: string;
  image?: string;
  imageAlt?: string;
  heroLine?: string;
  heroCta?: string;
  stats: { value: string; label: string }[];
  pages: string[];
  details: string[];
};

const showcaseSites: ShowcaseSite[] = [
  {
    name: "Suchbliss",
    category: "Wellness · Yoga & Strength",
    tagline: "Holistic yoga and strength for women 35+",
    summary:
      "A membership website for a yoga and strength program built around the founder's years of expertise. It walks a visitor from the first promise to a free-trial sign-up.",
    url: "https://suchbliss.com/",
    display: "suchbliss.com",
    image: "/portfolio/suchbliss-full.webp",
    imageAlt: "Full-page view of the Suchbliss website, a holistic yoga and strength program for women 35 and above",
    stats: [
      { value: "4", label: "Membership plans" },
      { value: "7 days", label: "Batches a week" },
      { value: "Free", label: "Trial entry" },
    ],
    pages: ["Home", "Plans", "Events", "Blogs", "FAQs", "Contact"],
    details: [
      "Home with a clear promise, founder video and member stories",
      "Plans page with four tiers and a free-trial entry point",
      "Webinar registration page for women 35+",
      "One-tap WhatsApp and email contact",
    ],
  },
  {
    name: "Excellent Students' Academy",
    category: "Education · Coaching Institute",
    tagline: "Class 1 to 12 coaching in Rohini, Delhi and Lucknow",
    summary:
      "A coaching institute website that leads with the institute's story and results, and pushes every page towards a free demo class.",
    heroLine: "Eleven years of patient, disciplined coaching in Rohini.",
    heroCta: "Book a free demo",
    stats: [
      { value: "2015", label: "Operating since" },
      { value: "500+", label: "Students mentored" },
      { value: "84%", label: "Avg board score, 2026" },
      { value: "100%", label: "Pass rate, 2026" },
    ],
    pages: ["Home", "Programs", "About", "Faculty", "Results", "Gallery", "Time Table", "Blog", "FAQ", "Contact"],
    details: [
      "Programs: Foundation, Middle School, Board Prep, Senior Secondary and Crash Courses",
      "Faculty page with a profile for every mentor",
      "Contact page with a callback form, WhatsApp enquiry form and a card for each branch",
      "Three centres: Rohini Sector 7, Rohini Sector 15 and Lucknow Thakurganj",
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
            eyebrow="Featured Websites"
            title="Websites we have built, page by page"
            description="Two recent builds, with the pages and figures each site shows its own visitors."
          />
          <div className="grid gap-8 lg:grid-cols-2">
            {showcaseSites.map((site) => (
              <article
                key={site.name}
                className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg shadow-ink-900/5"
              >
                <div className="relative overflow-hidden bg-gradient-to-br from-ink-900 via-[#2a1a08] to-ink-900 px-7 pb-7 pt-8 text-white">
                  <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full blur-3xl" style={{ background: "rgba(212,130,10,0.25)" }} />
                  <div className="relative">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em]" style={{ color: "#d4820a" }}>
                      {site.category}
                    </p>
                    <h3 className="mt-3 font-heading text-3xl font-bold leading-tight">{site.name}</h3>
                    <p className="mt-2 text-base text-slate-300">{site.tagline}</p>
                  </div>
                </div>

                {site.image && (
                  <div className="border-b border-slate-200 bg-slate-100 p-5">
                    <div className="mx-auto max-w-[320px] overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-md">
                      <div className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-50 px-3 py-2">
                        <span className="h-2 w-2 rounded-full bg-red-400" aria-hidden="true" />
                        <span className="h-2 w-2 rounded-full bg-amber-400" aria-hidden="true" />
                        <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                        <span className="ml-2 truncate font-mono text-[11px] text-slate-500">{site.display}</span>
                      </div>
                      <div className="max-h-[420px] overflow-y-auto">
                        <Image src={site.image} alt={site.imageAlt ?? site.name} width={370} height={2000} className="block h-auto w-full" />
                      </div>
                    </div>
                    <p className="mt-3 text-center text-xs text-slate-500">Scroll inside the frame to see the full home page</p>
                  </div>
                )}

                {!site.image && site.heroLine && (
                  <div className="border-b border-slate-200 bg-slate-100 p-5">
                    <div className="mx-auto flex min-h-[360px] max-w-[320px] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#0b1f2a] via-[#12303f] to-[#0b1f2a] p-6 text-white shadow-md">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-300">Hero line from the site</p>
                      <p className="font-heading text-3xl font-bold leading-tight">{site.heroLine}</p>
                      <span className="inline-flex w-fit rounded-full bg-red-500 px-4 py-2 text-xs font-semibold">{site.heroCta}</span>
                    </div>
                    <p className="mt-3 text-center text-xs text-slate-500">Typeset from the site's own headline. Screenshots can be added once supplied</p>
                  </div>
                )}

                <div className="flex flex-1 flex-col p-7">
                  <p className="text-sm leading-relaxed text-slate-600">{site.summary}</p>

                  <div className={`mt-6 grid gap-3 ${site.stats.length === 4 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3"}`}>
                    {site.stats.map((stat) => (
                      <div key={stat.label} className="rounded-2xl border border-amber-100 bg-amber-50/60 px-3 py-4 text-center">
                        <div className="font-heading text-2xl font-bold" style={{ color: "#d4820a" }}>{stat.value}</div>
                        <div className="mt-1 text-[11px] font-medium leading-tight text-slate-500">{stat.label}</div>
                      </div>
                    ))}
                  </div>

                  <h4 className="mt-7 text-xs font-semibold uppercase tracking-widest text-slate-500">Pages</h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {site.pages.map((page) => (
                      <span key={page} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700">
                        {page}
                      </span>
                    ))}
                  </div>

                  <ul className="mt-6 space-y-2.5 text-sm text-slate-700">
                    {site.details.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "#d4820a" }} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-8">
                    {site.url ? (
                      <a
                        href={site.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center rounded-full px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110"
                        style={{ background: "linear-gradient(135deg, #d4820a, #b06008)" }}
                      >
                        Visit Live Site
                      </a>
                    ) : (
                      <a
                        href="/contact#lead-form"
                        className="inline-flex items-center rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-ink-900 transition hover:border-brand-400 hover:text-brand-700"
                      >
                        Want a site like this? Get a quote
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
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

