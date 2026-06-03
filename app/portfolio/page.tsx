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

