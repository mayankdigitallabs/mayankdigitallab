# Setup Guide

## 1) Install dependencies

```bash
npm install
```

## 2) Create Supabase project

- Create a new Supabase project.
- Copy the **Project URL** and **Anon key**.

## 3) Apply schema + seed

In the Supabase SQL editor, run:

1. `supabase/migrations/001_init.sql`
2. `supabase/seed.sql`

## 4) Configure environment

Create `.env.local` from `.env.example`:

```bash
cp .env.example .env.local
```

Fill in:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_SITE_URL` (e.g. `http://localhost:3000`)

## 5) Admin access

- In Supabase Auth, create a user.
- Set `app_metadata.role = "admin"` for that user.
- Log in at `/admin/login`.

## 6) Run the app

```bash
npm run dev
```

Visit `http://localhost:3000`.

## Deployment (Vercel)

1. Push repo to GitHub.
2. Import project in Vercel.
3. Add the same environment variables.
4. Deploy.

## Notes

- Public pages read from Supabase using RLS policies.
- Leads can be inserted publicly; only admins can view/update.
- Blog posts show only `status = 'published'`.

## Storage bucket for uploads

Create a Supabase Storage bucket named `media` and set it to public (or add a policy for admin uploads).
The admin form will upload images there and auto-fill the image URL fields.
