import { cache } from "react";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type Country = {
  id: string;
  code: string;
  name: string;
  currency: string;
  default_grade_system: string;
};

export type Stage = {
  id: string;
  country_code: string;
  stage_key: string;
  title: string;
  sort: number;
};

export type GradeBucket = {
  id: string;
  country_code: string;
  label: string;
  sort: number;
  stage_key: string;
};

export type Subject = {
  id: string;
  country_code: string;
  stage_key: string;
  slug: string;
  title: string;
  available_in_buckets: string[] | null;
  seo_title: string | null;
  seo_desc: string | null;
  page_content: string | null;
};

export type Exam = {
  id: string;
  country_code: string;
  slug: string;
  title: string;
  description: string | null;
  page_content: string | null;
};

export type Program = {
  id: string;
  country_code: string;
  slug: string;
  title: string;
  summary: string | null;
  features: string[] | null;
  hero_image_url: string | null;
};

export type PricingPlan = {
  id: string;
  country_code: string;
  audience: "parent" | "student" | "both";
  name: string;
  price_label: string;
  description: string | null;
  features: string[] | null;
  cta_label: string | null;
};

export type Tutor = {
  id: string;
  country_code: string;
  name: string;
  bio: string | null;
  subjects: string[] | null;
  photo_url: string | null;
};

export type BlogPost = {
  id: string;
  country_code: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string | null;
  cover_image_url: string | null;
  seo_title: string | null;
  seo_desc: string | null;
  published_at: string | null;
  status: string;
};

const fallbackCountries: Country[] = [
  {
    id: "local",
    code: "uk",
    name: "United Kingdom",
    currency: "GBP",
    default_grade_system: "UK",
  },
];

const getSupabase = async () => createSupabaseServerClient();

type SupabaseClientType = Awaited<ReturnType<typeof createSupabaseServerClient>>;
type QueryError = { message?: string } | null;
type QueryResult<T> = { data: T | null; error: QueryError };
type QueryRunner<T> = (supabase: SupabaseClientType) => PromiseLike<QueryResult<T>> | QueryResult<T>;

async function safeListQuery<T>(
  run: QueryRunner<T[]>,
  fallback: T[] = []
): Promise<T[]> {
  try {
    const supabase = await getSupabase();
    const { data, error } = await run(supabase);
    if (error) {
      console.error("Supabase list query error:", error.message ?? error);
      return fallback;
    }
    return (data ?? fallback) as T[];
  } catch (error) {
    console.error("Supabase list query failed:", error);
    return fallback;
  }
}

async function safeSingleQuery<T>(
  run: QueryRunner<T>,
  fallback: T | null = null
): Promise<T | null> {
  try {
    const supabase = await getSupabase();
    const { data, error } = await run(supabase);
    if (error) {
      console.error("Supabase single query error:", error.message ?? error);
      return fallback;
    }
    return (data ?? fallback) as T | null;
  } catch (error) {
    console.error("Supabase single query failed:", error);
    return fallback;
  }
}

export const getCountries = cache(async () => {
  return safeListQuery<Country>((supabase) => supabase.from("countries").select("*").order("name"), fallbackCountries);
});

export const getCountryByCode = cache(async (code: string) => {
  const result = await safeSingleQuery<Country>((supabase) => supabase.from("countries").select("*").eq("code", code).maybeSingle());
  return result ?? fallbackCountries.find((country) => country.code === code) ?? null;
});

export const getStages = cache(async (countryCode: string) => {
  return safeListQuery<Stage>((supabase) =>
    supabase.from("stages").select("*").eq("country_code", countryCode).order("sort")
  );
});

export const getGradeBuckets = cache(async (countryCode: string) => {
  return safeListQuery<GradeBucket>((supabase) =>
    supabase.from("grade_buckets").select("*").eq("country_code", countryCode).order("sort")
  );
});

export const getSubjects = cache(async (countryCode: string) => {
  return safeListQuery<Subject>((supabase) =>
    supabase.from("subjects").select("*").eq("country_code", countryCode).order("title")
  );
});

export const getSubjectsByStage = cache(async (countryCode: string, stageKey: string) => {
  return safeListQuery<Subject>((supabase) =>
    supabase
      .from("subjects")
      .select("*")
      .eq("country_code", countryCode)
      .eq("stage_key", stageKey)
      .order("title")
  );
});

export const getSubjectBySlug = cache(async (countryCode: string, slug: string) => {
  return safeSingleQuery<Subject>((supabase) =>
    supabase.from("subjects").select("*").eq("country_code", countryCode).eq("slug", slug).maybeSingle()
  );
});

export const getExams = cache(async (countryCode: string) => {
  return safeListQuery<Exam>((supabase) =>
    supabase.from("exams").select("*").eq("country_code", countryCode).order("title")
  );
});

export const getExamBySlug = cache(async (countryCode: string, slug: string) => {
  return safeSingleQuery<Exam>((supabase) =>
    supabase.from("exams").select("*").eq("country_code", countryCode).eq("slug", slug).maybeSingle()
  );
});

export const getPrograms = cache(async (countryCode: string) => {
  return safeListQuery<Program>((supabase) =>
    supabase.from("programs").select("*").eq("country_code", countryCode).order("title")
  );
});

export const getProgramBySlug = cache(async (countryCode: string, slug: string) => {
  return safeSingleQuery<Program>((supabase) =>
    supabase.from("programs").select("*").eq("country_code", countryCode).eq("slug", slug).maybeSingle()
  );
});

export const getPricingPlans = cache(async (countryCode: string) => {
  return safeListQuery<PricingPlan>((supabase) =>
    supabase.from("pricing_plans").select("*").eq("country_code", countryCode).order("name")
  );
});

export const getTutors = cache(async (countryCode: string) => {
  return safeListQuery<Tutor>((supabase) =>
    supabase.from("tutors").select("*").eq("country_code", countryCode).order("name")
  );
});

export const getBlogPosts = cache(async (countryCode: string) => {
  return safeListQuery<BlogPost>((supabase) =>
    supabase
      .from("blog_posts")
      .select("*")
      .eq("country_code", countryCode)
      .eq("status", "published")
      .order("published_at", { ascending: false })
  );
});

export const getBlogPostBySlug = cache(async (countryCode: string, slug: string) => {
  return safeSingleQuery<BlogPost>((supabase) =>
    supabase
      .from("blog_posts")
      .select("*")
      .eq("country_code", countryCode)
      .eq("slug", slug)
      .eq("status", "published")
      .maybeSingle()
  );
});



