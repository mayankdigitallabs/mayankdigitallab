// Copy the value of BLOG_METADATA_TEMPLATE into data/blogs.ts and replace placeholders.
export const BLOG_METADATA_TEMPLATE = `{
  slug: "{{SLUG}}",
  title: "{{TITLE}}",
  description: "{{DESCRIPTION}}",
  date: "{{YYYY-MM-DD}}",
  category: "{{CATEGORY}}",
  readTime: "{{READ_TIME}}",
  keywords: [
    "{{KEYWORD_1}}",
    "{{KEYWORD_2}}",
    "{{KEYWORD_3}}"
  ],
  featured: false,
  published: true,
},`;
