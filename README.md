# Al Amanah Cars

A polished Arabic-first automotive showroom website built with Next.js, React, Tailwind CSS, and optional Supabase integration. The project presents a premium vehicle inventory experience with RTL layouts, responsive listing pages, vehicle detail pages, WhatsApp inquiry flows, and showroom-focused content sections.

## Overview

Al Amanah Cars is designed for a dealership or showroom that needs a fast, modern, and trust-focused online presence. It ships with seeded inventory data so it can run immediately, while also supporting Supabase as a production data source.

## Features

- Arabic RTL interface with responsive layouts.
- Homepage hero with media-led vehicle spotlight.
- New arrivals and electric vehicles carousel sections.
- Inventory listing page with filters for brand, category, year, price, mileage, fuel type, and transmission.
- Vehicle detail pages with specs, pricing, WhatsApp inquiry links, and related vehicles.
- Sell-your-car form with photos, and a staff dashboard for cars and sell requests.
- Price estimate page that compares a car with similar demo references and shows a range. Gemini only turns a typed description into form fields; the price is calculated in code.
- Favorites saved on the visitor's device, without an account, and a shareable comparison of up to three cars.
- About page with showroom positioning, contact details, and trust messaging.
- Optional Supabase integration with local seed-data fallback.
- Production-ready Next.js build configuration.

## Tech Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Supabase SSR
- Radix UI primitives
- Lucide React icons

## Project Structure

```txt
src/
  app/                 App Router pages and route-level UI
  components/          Reusable UI, layout, hero, home, and car components
  lib/
    data/              Seed inventory and data loaders
    supabase/          Server-only Supabase access, staff checks, and attempt limits
    types/             Shared TypeScript types
    utils/             Formatting, filters, WhatsApp, and UI helpers
public/
  brand/               Brand assets
  brands/              Vehicle brand SVG marks
  cars/                Vehicle imagery
  people/              Customer imagery
  videos/              Hero video asset
supabase/
  schema.sql           Database schema starter
```

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open the app:

```txt
http://localhost:3000
```

## Environment Variables

Copy the example file and fill in the values you need:

```bash
cp .env.example .env.local
```

Available variables:

```txt
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_HERO_VIDEO_URL=
NEXT_PUBLIC_HERO_VIDEO_MP4_URL=
NEXT_PUBLIC_HERO_VIDEO_WEBM_URL=
GEMINI_API_KEY=
GEMINI_MODEL=
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_WHATSAPP_NUMBER=
NEXT_PUBLIC_SHOWROOM_PHONE=
NEXT_PUBLIC_SHOWROOM_ADDRESS=
NEXT_PUBLIC_SHOWROOM_HOURS=
NEXT_PUBLIC_INSTAGRAM_URL=
NEXT_PUBLIC_FACEBOOK_URL=
```

The prices in `src/lib/data/price-references.json` are invented for the demo. Replace them with real listings before using the estimates for anything real.

The app works without Supabase credentials by falling back to the seeded inventory data in `src/lib/data/seed-cars.ts`.

## Supabase Setup

Without Supabase the site shows the demo cars, and the dashboard and the sell form stay off.

1. Run `supabase/schema.sql` in the SQL editor of a new project, **before** connecting the site to it.
2. In Authentication settings, turn off new user sign-ups.
3. Set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY`.
4. `node --env-file=.env.local scripts/seed-cars.mjs` adds the demo cars.
5. `node --env-file=.env.local scripts/add-staff.mjs` creates a staff login for `/dashboard`.

How access is protected:

- Row level security is on for every table. Visitors can read unsold cars and nothing else.
- Only users listed in `staff` can use the dashboard. Every page and action checks this, and the database checks it again.
- The browser never talks to Supabase. Sessions are in `HttpOnly` cookies, and the keys stay on the server.
- Sell request photos are in a private bucket. Photos are redrawn on upload, which removes location data.
- Login attempts and sell requests are limited per visitor, counted in the database.

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run type-check
npm test                                        # estimate engine, including its measured error
node scripts/generate-price-references.mjs      # rewrites the demo prices
```

## Deployment

This project can be deployed to any platform that supports Next.js, including Vercel. Configure the environment variables in your hosting provider and run:

```bash
npm run build
```

## Notes

- The interface is Arabic-first and uses RTL document direction.
- Vehicle data can come from Supabase or the local seed dataset.
- WhatsApp links are generated from environment variables and gracefully fall back when no number is configured.

