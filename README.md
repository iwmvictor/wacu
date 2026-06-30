# Wacu — Next.js 16 Commerce Platform

Rwanda's curated productivity marketplace. Built with Next.js 16 App Router, TypeScript, Tailwind v4, Supabase-ready, PWA-capable.

## Stack
- **Framework:** Next.js 16 (App Router, TypeScript)
- **Styling:** Tailwind CSS v4 + CSS custom properties design system + SCSS (Footer)
- **State:** React Context (Cart, Recently Viewed) + localStorage
- **Charts:** Recharts (Admin analytics)
- **PWA:** Service Worker + Web App Manifest
- **SEO/AEO/GEO:** Structured data (schema.org), sitemap.xml, robots.txt with AI bot rules, Open Graph, geo meta tags
- **Auth:** NextAuth-ready stubs (Google + email/password)
- **DB:** Supabase-ready (schema in `/supabase/schema.sql`)

## Quick Start
```bash
cp .env.local.example .env.local   # fill in Supabase credentials
npm install
npm run dev                         # http://localhost:3000
```

## Routes
| Route | Description |
|-------|-------------|
| `/` | Homepage with hero, search, featured products |
| `/shop` | Shop with infinite scroll, filters, sort |
| `/shop/[collection]/[slug]` | Product detail with zoom gallery, sticky CTA |
| `/cart` | Cart page with coupon |
| `/checkout` | 2-step checkout with address autocomplete |
| `/auth/signin` | Sign in (email + Google OAuth stub) |
| `/auth/signup` | Sign up with password strength |
| `/auth/forgot-password` | Password reset |
| `/account` | Customer account hub |
| `/account/orders` | Order history |
| `/account/wishlist` | Saved products |
| `/account/settings` | Profile settings |
| `/admin` | Admin dashboard with analytics charts |
| `/admin/products` | Product management |
| `/admin/orders` | Order management |
| `/admin/customers` | Customer management |
| `/admin/coupons` | Discount code management |
| `/admin/analytics` | Sales analytics |
| `/admin/banners` | Banner management |
| `/admin/reviews` | Review moderation |
| `/admin/settings` | Store settings |

## Features
- ✅ Mobile-first responsive design
- ✅ Bottom navigation (mobile)
- ✅ Dark mode design system
- ✅ PWA (installable, offline-capable)
- ✅ Predictive search with recent + popular
- ✅ Infinite scroll on shop
- ✅ Zoom-on-hover product gallery
- ✅ Free shipping progress bar
- ✅ First-visit coupon popup
- ✅ PWA install banner
- ✅ Sticky Add to Cart (mobile)
- ✅ Skeleton loading states
- ✅ Admin dashboard with recharts
- ✅ Structured data (SEO + AEO)
- ✅ sitemap.xml + robots.txt with AI crawler rules
- ✅ GEO meta tags (Rwanda)
- ✅ Recently viewed products
- ✅ Wishlist (localStorage)
- ✅ Cart drawer with coupon
- ✅ Address autocomplete (Rwanda districts)
- ✅ Guest + authenticated checkout

## Connect Supabase
1. Create project at supabase.com
2. Run `supabase/schema.sql` in SQL Editor
3. Fill `.env.local` with credentials
4. Swap `TODO:` stubs in API routes with real Supabase calls

## Connect NextAuth
```bash
npm install next-auth
```
Create `/src/app/api/auth/[...nextauth]/route.ts` with Google + Credentials providers.
