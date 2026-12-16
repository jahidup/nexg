# NexGenAiTech — Corporate Website

Premium, production-grade marketing & lead-generation website for **NexGenAiTech**
(an AI-first software development company). Built with **Next.js 15 (App Router)**,
**TypeScript**, **Tailwind CSS**, and **shadcn/ui**.

## Highlights

- **Premium design system** — bespoke typography (Geist + Inter), motion, and a
  refined dark/light palette defined in `src/app/globals.css`.
- **19-section homepage** — hero, services, industries, tech stack, AI showcase,
  process, portfolio, testimonials, FAQ, founder, CTA bands, and more.
- **Full subpage set** — About, Services, Industries, Process, Portfolio, Contact,
  Offers, AI Chat, Blog, plus dedicated solution pages (healthcare, ecommerce,
  schools, coaching centers, startups, NGOs) and service category pages
  (web, mobile, custom software, SaaS, e-commerce, UI/UX, AI development,
  digital transformation).
- **SEO-ready** — per-page metadata, JSON-LD structured data, `sitemap`,
  `robots.txt`, and Open Graph tags.
- **Accessible** — skip-to-content link, semantic landmarks, keyboard-friendly
  navigation with dropdown menus and a responsive mobile sheet.
- **Standalone output** — `output: "standalone"` for minimal Docker/Caddy deploys.

## Tech Stack

| Area        | Tool                                            |
| ----------- | ----------------------------------------------- |
| Framework   | Next.js 15 (App Router, RSC)                    |
| Language    | TypeScript                                      |
| Styling     | Tailwind CSS + CSS variables                    |
| UI primitives | shadcn/ui                                    |
| Fonts       | Geist, Inter (via `next/font`)                  |
| Database    | Prisma (SQLite dev driver — `prisma/schema.prisma`) |
| Deployment  | Caddy + Node standalone (`Caddyfile`, `keep-server.sh`) |

## Getting Started

```bash
# install dependencies
npm install            # or: bun install / pnpm install

# generate the Prisma client
npm run db:generate

# start the dev server (http://localhost:3000)
npm run dev
```

### Production build

```bash
npm run build          # produces a self-contained .next/standalone bundle
npm start              # runs the standalone server (NODE_ENV=production)
```

## Project Structure

```
src/
├── app/                 # App Router routes (pages + route handlers)
│   ├── about/  services/  industries/  process/  portfolio/
│   ├── contact/  offers/  ai-chat/  blog/
│   ├── solutions-for-*/  *-development-company/  *-services/
│   ├── api/             # backend route handlers
│   └── globals.css      # design system (tokens, typography, motion)
├── components/
│   ├── layout/          # Header, Footer, SiteShell, CtaBand
│   ├── home/            # homepage sections + HeroVisual, AIShowcase
│   └── ui/              # shared primitives (SectionHeading, PageHero, …)
├── hooks/
├── lib/                 # constants, utilities, content config
public/                  # logo.svg, robots.txt
prisma/                  # schema.prisma
```

Content (services, industries, tech stack, FAQ, AI showcase, founder) is
centralized in `src/lib/constants.ts` — edit there to update site-wide copy.

## Configuration

- `next.config.ts` — standalone output, remote image hosts (`i.ibb.co`,
  `ui-avatars.com`, `res.cloudinary.com`), and a permanent redirect from
  `contact.nexgenaitech.online` → `www.nexgenaitech.online/contact`.
- `.env*` files are git-ignored. Provide your own for database URLs, API keys,
  etc.

## License

Proprietary © NexGenAiTech. All rights reserved.
