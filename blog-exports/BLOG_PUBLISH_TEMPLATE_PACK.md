# Blog Publish Template Pack

Use this pack every time you publish a new blog manually.

## 1) Choose your slug

Rule:
- Lowercase only
- Use `-` between words
- No spaces, no `_`, no special characters
- Keep the year when relevant

Example:
- `best-ai-tools-for-developers-2026`

## 2) Create blog HTML file

1. Copy `blog-exports/templates/blog-post.template.html`
2. Save as `data/<slug>.html`

Example:
- `data/best-ai-tools-for-developers-2026.html`

## 3) Register metadata in `data/blogs.ts`

1. Copy `blog-exports/templates/blog-metadata.template.ts`
2. Paste object into `blogPosts` array
3. Replace all placeholders

## 4) Add cover mapping in `components/BlogClient.tsx`

1. Copy line from `blog-exports/templates/cover-images.template.ts`
2. Paste in `coverImages` map
3. Use the same hero image ID used in your HTML

## 5) Add same cover mapping in `components/BlogPostLayout.tsx`

1. Copy line from `blog-exports/templates/cover-images.template.ts`
2. Paste in `coverImages` map
3. Keep same Pexels photo ID

## 6) Validate locally

```powershell
npm run build
```

## 7) Deploy live

Use the commands in `blog-exports/templates/deploy-commands.template.ps1`.

## 8) Verify live URL

```text
https://mayankdigitallab.vercel.app/blog/<slug>
```

## Required checklist before deploy

- HTML file exists in `data/<slug>.html`
- `slug` in `data/blogs.ts` exactly matches HTML filename
- `published: true`
- Cover image mapping added in both component files
- `npm run build` passes
