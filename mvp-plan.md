# MVP Plan: FLOHH SEO & SSR Demo

## Description
A Next.js SSR/SSG demo showcasing server-rendered artist pages with full technical SEO implementation including meta tags, Open Graph, structured data, sitemap generation, and Core Web Vitals optimization — proving production-ready SEO engineering for The FLOHH platform.

## Tech Stack
- **frontend**: Next.js 14 (App Router) + Tailwind CSS
- **backend**: Next.js API Routes + Node.js
- **database**: SQLite (better-sqlite3)
- **testing**: Playwright

## Features
1. SSR/SSG Artist Pages — Pre-rendered dynamic artist pages using generateStaticParams with ISR, demonstrating curl-testable server-rendered HTML with full SEO content visible to crawlers
2. Complete Meta & Open Graph System — Dynamic per-page title, description, canonical URL, Open Graph tags (with 1200x630 image), and Twitter Card tags using Next.js Metadata API, verifiable via social preview tools
3. Structured Data (JSON-LD) — Person schema on artist pages, FAQPage schema on How to Play, and WebApplication schema on homepage, all validated against Google Rich Results Test
4. Dynamic Sitemap & Robots — Auto-generated sitemap.xml from artist database and robots.txt with proper crawl directives, ready for Google Search Console submission
5. Core Web Vitals Dashboard — Built-in Lighthouse score display showing LCP, CLS, and FID metrics with lazy-loaded images, optimized bundles, and caching headers achieving 90+ mobile performance score

## Pages
- Homepage
- How to Play
- Leaderboard
- Artist Detail
- SEO Audit Dashboard

## API Endpoints
- GET /api/artists — List all artists with streaming stats
- GET /api/artists/[slug] — Single artist detail with chart data
- GET /api/leaderboard — Ranked leaderboard data
- GET /sitemap.xml — Dynamic XML sitemap
- GET /robots.txt — Robots configuration
- GET /api/seo-audit — Page-level SEO validation report

## Data Models
### Artist
Fields: id, name, slug, image, genre, streamCount, chartPosition, fantasyPoints, bio, createdAt

### LeaderboardEntry
Fields: id, rank, artistId, totalPoints, weeklyChange, updatedAt

### PageSEO
Fields: id, path, title, description, ogImage, schema_type, canonicalUrl
