# HADI — AI Faceless Video Platform

Next.js 14 (App Router) + Tailwind CSS scaffold matching the HADI design system
(dark premium UI, Fraunces + Manrope, violet accent).

## What's included

Marketing pages (`app/(marketing)`): Home, Features, Pricing, Tutorials, FAQ,
Help Center, Contact — shared Navbar/Footer layout.

Auth pages (`app/(auth)`): Login, Register, Forgot Password — shared centered
card layout.

App pages (`app/(app)`): Dashboard, Create Video (multi-step wizard), My
Videos (search/filter), Settings (tabbed), Admin — shared Sidebar layout.

This is a **frontend scaffold**: all data (videos, stats, users, voices) is
mocked directly in each page's file. There is no database, authentication
backend, or payment integration wired up yet — every button and form is
visual/interactive on the client but doesn't persist anything.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Next steps to make it a real backend-connected app

- Wire up real auth (NextAuth.js, Clerk, or a custom API) for Login/Register/2FA
- Replace mocked arrays in each page with data fetched from your API/database
- Add a Postgres database (see the schema in the specification doc) via
  Prisma or Drizzle
- Integrate Stripe for subscriptions and credit top-ups
- Connect actual AI providers for script/voice/video/image generation
- Add Cloudflare R2 (or S3) for video/asset storage

## Structure

```
app/
  (marketing)/   Home, Features, Pricing, Tutorials, FAQ, Help, Contact
  (auth)/        Login, Register, Forgot Password
  (app)/         Dashboard, Create Video, My Videos, Settings, Admin
components/
  marketing/     Navbar, Footer, Filmstrip
  app/           Sidebar, Topbar
  ui/            Button, Eyebrow
```
