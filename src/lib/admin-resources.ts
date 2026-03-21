export type ResourceField = {
  name: string;
  label: string;
  type: "text" | "textarea" | "json" | "select" | "date";
  options?: { value: string; label: string }[];
};

export type ResourceConfig = {
  table: string;
  label: string;
  fields: ResourceField[];
};

export const resourceConfigs: Record<string, ResourceConfig> = {
  subjects: {
    table: "subjects",
    label: "Subjects",
    fields: [
      { name: "country_code", label: "Country code", type: "text" },
      { name: "stage_key", label: "Stage key", type: "text" },
      { name: "slug", label: "Slug", type: "text" },
      { name: "title", label: "Title", type: "text" },
      { name: "available_in_buckets", label: "Available buckets (JSON array)", type: "json" },
      { name: "seo_title", label: "SEO title", type: "text" },
      { name: "seo_desc", label: "SEO description", type: "textarea" },
      { name: "page_content", label: "Page content (Markdown)", type: "textarea" },
    ],
  },
  exams: {
    table: "exams",
    label: "Exams",
    fields: [
      { name: "country_code", label: "Country code", type: "text" },
      { name: "slug", label: "Slug", type: "text" },
      { name: "title", label: "Title", type: "text" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "page_content", label: "Page content (Markdown)", type: "textarea" },
    ],
  },
  programs: {
    table: "programs",
    label: "Programs",
    fields: [
      { name: "country_code", label: "Country code", type: "text" },
      { name: "slug", label: "Slug", type: "text" },
      { name: "title", label: "Title", type: "text" },
      { name: "summary", label: "Summary", type: "textarea" },
      { name: "features", label: "Features (JSON array)", type: "json" },
      { name: "hero_image_url", label: "Hero image URL", type: "text" },
    ],
  },
  pricing_plans: {
    table: "pricing_plans",
    label: "Pricing Plans",
    fields: [
      { name: "country_code", label: "Country code", type: "text" },
      { name: "audience", label: "Audience (parent|student|both)", type: "text" },
      { name: "name", label: "Name", type: "text" },
      { name: "price_label", label: "Price label", type: "text" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "features", label: "Features (JSON array)", type: "json" },
      { name: "cta_label", label: "CTA label", type: "text" },
    ],
  },
  tutors: {
    table: "tutors",
    label: "Tutors",
    fields: [
      { name: "country_code", label: "Country code", type: "text" },
      { name: "name", label: "Name", type: "text" },
      { name: "bio", label: "Bio", type: "textarea" },
      { name: "subjects", label: "Subjects (JSON array)", type: "json" },
      { name: "photo_url", label: "Photo URL", type: "text" },
    ],
  },
  blog_posts: {
    table: "blog_posts",
    label: "Blog Posts",
    fields: [
      { name: "country_code", label: "Country code", type: "text" },
      { name: "title", label: "Title", type: "text" },
      { name: "slug", label: "Slug", type: "text" },
      { name: "excerpt", label: "Excerpt", type: "textarea" },
      { name: "content", label: "Content (Markdown)", type: "textarea" },
      { name: "cover_image_url", label: "Cover image URL", type: "text" },
      { name: "seo_title", label: "SEO title", type: "text" },
      { name: "seo_desc", label: "SEO description", type: "textarea" },
      { name: "published_at", label: "Published at (ISO)", type: "text" },
      { name: "status", label: "Status (draft|published)", type: "text" },
    ],
  },
};
