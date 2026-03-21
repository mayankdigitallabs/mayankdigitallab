import { MetadataRoute } from "next";
import path from "node:path";
import { stat } from "node:fs/promises";
import { getCountries, getBlogPosts, getPrograms, getSubjects, getExams, getStages } from "@/lib/data";
import { absoluteUrl } from "@/lib/seo";

type SitemapEntry = MetadataRoute.Sitemap[number];

async function getFileLastModified(relativePath: string, fallback: Date): Promise<Date> {
  try {
    const filePath = path.join(process.cwd(), relativePath);
    const fileStat = await stat(filePath);
    return fileStat.mtime;
  } catch {
    return fallback;
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const countries = await getCountries();
  const localServiceSlugs = [
    "website-designer-gurugram",
    "seo-services-gurugram",
    "digital-marketing-agency-gurugram",
  ];
  const fallbackDate = new Date("2026-03-20T00:00:00.000Z");
  const entries = new Map<string, SitemapEntry>();

  const [
    homeLastMod,
    subjectsLastMod,
    stageLastMod,
    subjectLastMod,
    programsLastMod,
    programDetailLastMod,
    tutorsLastMod,
    pricingLastMod,
    blogLastMod,
    blogDetailLastMod,
    contactLastMod,
    examPrepLastMod,
    examDetailLastMod,
    servicesLastMod,
    serviceDetailLastMod,
  ] = await Promise.all([
    getFileLastModified("src/app/(public)/[country]/page.tsx", fallbackDate),
    getFileLastModified("src/app/(public)/[country]/subjects/page.tsx", fallbackDate),
    getFileLastModified("src/app/(public)/[country]/subjects/[stage]/page.tsx", fallbackDate),
    getFileLastModified("src/app/(public)/[country]/subjects/[stage]/[subject]/page.tsx", fallbackDate),
    getFileLastModified("src/app/(public)/[country]/programs/page.tsx", fallbackDate),
    getFileLastModified("src/app/(public)/[country]/programs/[slug]/page.tsx", fallbackDate),
    getFileLastModified("src/app/(public)/[country]/tutors/page.tsx", fallbackDate),
    getFileLastModified("src/app/(public)/[country]/pricing/page.tsx", fallbackDate),
    getFileLastModified("src/app/(public)/[country]/blog/page.tsx", fallbackDate),
    getFileLastModified("src/app/(public)/[country]/blog/[slug]/page.tsx", fallbackDate),
    getFileLastModified("src/app/(public)/[country]/contact/page.tsx", fallbackDate),
    getFileLastModified("src/app/(public)/[country]/exam-prep/page.tsx", fallbackDate),
    getFileLastModified("src/app/(public)/[country]/exam-prep/[exam]/page.tsx", fallbackDate),
    getFileLastModified("src/app/(public)/[country]/services/page.tsx", fallbackDate),
    getFileLastModified(
      "src/app/(public)/[country]/services/digital-marketing-agency-gurugram/page.tsx",
      fallbackDate
    ),
  ]);

  const upsert = (url: string, entry: Omit<SitemapEntry, "url">) => {
    entries.set(url, { url, ...entry });
  };

  for (const country of countries) {
    const [posts, programs, subjects, exams, stages] = await Promise.all([
      getBlogPosts(country.code),
      getPrograms(country.code),
      getSubjects(country.code),
      getExams(country.code),
      getStages(country.code),
    ]);

    upsert(absoluteUrl(`/${country.code}`), {
      lastModified: homeLastMod,
      priority: 1,
      changeFrequency: "weekly",
    });
    upsert(absoluteUrl(`/${country.code}/subjects`), {
      lastModified: subjectsLastMod,
      priority: 0.6,
      changeFrequency: "monthly",
    });
    upsert(absoluteUrl(`/${country.code}/programs`), {
      lastModified: programsLastMod,
      priority: 0.6,
      changeFrequency: "monthly",
    });
    upsert(absoluteUrl(`/${country.code}/tutors`), {
      lastModified: tutorsLastMod,
      priority: 0.6,
      changeFrequency: "monthly",
    });
    upsert(absoluteUrl(`/${country.code}/pricing`), {
      lastModified: pricingLastMod,
      priority: 0.6,
      changeFrequency: "monthly",
    });
    upsert(absoluteUrl(`/${country.code}/blog`), {
      lastModified: blogLastMod,
      priority: 0.7,
      changeFrequency: "daily",
    });
    upsert(absoluteUrl(`/${country.code}/contact`), {
      lastModified: contactLastMod,
      priority: 0.6,
      changeFrequency: "monthly",
    });
    upsert(absoluteUrl(`/${country.code}/exam-prep`), {
      lastModified: examPrepLastMod,
      priority: 0.6,
      changeFrequency: "monthly",
    });
    upsert(absoluteUrl(`/${country.code}/services`), {
      lastModified: servicesLastMod,
      priority: 0.8,
      changeFrequency: "monthly",
    });
    localServiceSlugs.forEach((slug) => {
      upsert(absoluteUrl(`/${country.code}/services/${slug}`), {
        lastModified: serviceDetailLastMod,
        priority: 0.8,
        changeFrequency: "monthly",
      });
    });

    stages.forEach((stage) => {
      upsert(absoluteUrl(`/${country.code}/subjects/${stage.stage_key}`), {
        lastModified: stageLastMod,
        priority: 0.6,
        changeFrequency: "monthly",
      });
    });

    subjects.forEach((subject) => {
      upsert(absoluteUrl(`/${country.code}/subjects/${subject.stage_key}/${subject.slug}`), {
        lastModified: subjectLastMod,
        priority: 0.6,
        changeFrequency: "monthly",
      });
    });

    programs.forEach((program) => {
      upsert(absoluteUrl(`/${country.code}/programs/${program.slug}`), {
        lastModified: programDetailLastMod,
        priority: 0.6,
        changeFrequency: "monthly",
      });
    });

    exams.forEach((exam) => {
      upsert(absoluteUrl(`/${country.code}/exam-prep/${exam.slug}`), {
        lastModified: examDetailLastMod,
        priority: 0.6,
        changeFrequency: "monthly",
      });
    });

    posts.forEach((post) => {
      upsert(
        absoluteUrl(`/${country.code}/blog/${post.slug}`),
        {
          lastModified: post.published_at ? new Date(post.published_at) : blogDetailLastMod,
          priority: 0.7,
          changeFrequency: "daily",
        }
      );
    });
  }

  return Array.from(entries.values());
}
