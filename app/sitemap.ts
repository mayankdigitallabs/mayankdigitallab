import type { MetadataRoute } from "next";
import { getAllBlogPosts } from "@/data/blogs";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { locationPages } from "@/data/location-pages";
import { globalCities } from "@/data/global-locations";
import { marketplaces } from "@/data/ecommerce";

const staticRoutes: Array<{
  url: string;
  priority: number;
  changeFrequency: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
}> = [
  { url: "/",                                              priority: 1.0, changeFrequency: "weekly"  },
  { url: "/services",                                      priority: 0.9, changeFrequency: "monthly" },
  { url: "/pricing",                                       priority: 0.9, changeFrequency: "monthly" },
  { url: "/contact",                                       priority: 0.9, changeFrequency: "monthly" },
  { url: "/portfolio",                                     priority: 0.8, changeFrequency: "monthly" },
  { url: "/ai-agent-automation-services",                  priority: 0.8, changeFrequency: "monthly" },
  { url: "/ai-chatbot-crm-automation",                     priority: 0.8, changeFrequency: "monthly" },
  { url: "/ai-lead-qualification-follow-up-automation",    priority: 0.8, changeFrequency: "monthly" },
  { url: "/ecommerce-ecosystem",                            priority: 0.8, changeFrequency: "monthly" },
  { url: "/graphic-design-services",                       priority: 0.8, changeFrequency: "monthly" },
  { url: "/ui-ux-design-services",                         priority: 0.8, changeFrequency: "monthly" },
  { url: "/about",                                         priority: 0.7, changeFrequency: "monthly" },
  { url: "/testimonials",                                  priority: 0.7, changeFrequency: "monthly" },
  { url: "/gallery",                                       priority: 0.7, changeFrequency: "monthly" },
  { url: "/faqs",                                          priority: 0.6, changeFrequency: "monthly" },
  { url: "/blog",                                          priority: 0.9, changeFrequency: "daily"   },
  { url: "/locations",                                     priority: 0.8, changeFrequency: "monthly" },
  { url: "/digital-marketing-agency-gurugram",             priority: 0.9, changeFrequency: "monthly" },
  { url: "/digital-marketing-agency-saket",                priority: 0.9, changeFrequency: "monthly" },
  { url: "/seo-agency-gurugram",                           priority: 0.9, changeFrequency: "monthly" },
  { url: "/google-ads-agency-gurugram",                    priority: 0.9, changeFrequency: "monthly" },
  { url: "/ppc-company-india",                             priority: 0.9, changeFrequency: "monthly" },
  { url: "/performance-marketing-agency-india",            priority: 0.9, changeFrequency: "monthly" },
  { url: "/advertising-agency-gurgaon",                    priority: 0.9, changeFrequency: "monthly" },
  { url: "/linkedin-marketing-services",                   priority: 0.8, changeFrequency: "monthly" },
  { url: "/website-development-company-delhi-ncr",         priority: 0.8, changeFrequency: "monthly" },
  { url: "/website-development",                           priority: 0.8, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticEntries = staticRoutes.map(({ url, priority, changeFrequency }) => ({
    url: `${siteConfig.domain}${url}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));

  const blogEntries = getAllBlogPosts().map((post) => ({
    url: `${siteConfig.domain}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const portfolioEntries = projects.map((project) => ({
    url: `${siteConfig.domain}/portfolio/${project.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const locationEntries = locationPages.map((page) => ({
    url: `${siteConfig.domain}/${page.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const globalWebDevEntries = globalCities.map((c) => ({
    url: `${siteConfig.domain}/website-development/${c.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const marketplaceEntries = marketplaces.map((m) => ({
    url: `${siteConfig.domain}/ecommerce-ecosystem/${m.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticEntries, ...marketplaceEntries, ...blogEntries, ...portfolioEntries, ...locationEntries, ...globalWebDevEntries];
}
