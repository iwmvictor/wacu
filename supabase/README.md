# Wacu — Supabase Setup

## 1. Create a Supabase project
Go to https://supabase.com → New Project → give it a name.

## 2. Run the schema
In the Supabase dashboard → SQL Editor → paste `schema.sql` → Run.

## 3. Copy credentials
Project Settings → API:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`  
- `SUPABASE_SERVICE_ROLE_KEY` (keep secret, server-only)

## 4. Paste into .env.local
Copy `.env.local.example` to `.env.local` and fill in the values.

## 5. Enable Auth providers (optional)
Authentication → Providers → enable Google / Email

## 6. Storage (for product images)
Storage → New bucket: `product-images` (public)
Upload images from `/public/images/products/` to this bucket,
then update image URLs in `/src/lib/products.ts`.
