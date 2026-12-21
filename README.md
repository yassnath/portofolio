# Andreas Natanael Portfolio

Personal portfolio website for **Andreas Natanael Irawan**, an Information Systems graduate (GPA 3.86) from Malang, Indonesia, focused on **Full-Stack Web, Mobile, and Software Engineering**.

This portfolio is built to give recruiters, hiring managers, and engineering teams a clear, fast overview of production-ready work:

**Shipping maintainable web and mobile systems that keep real operations moving.**

## Positioning

Andreas combines full-stack web engineering (`Next.js`, `Laravel`, `C#`, `Prisma ORM`), mobile development (`Flutter`, `Kotlin`, `Jetpack Compose`), and relational databases (`PostgreSQL`, `SQL Server`, `MySQL`, `SQLite`) with structured authentication, RESTful APIs, and role-based access control (RBAC).

## Key Features

- **Recruiter-Focused Hero & Snapshot:** Animated `CountUp` metrics and clear engineering highlights above the fold.
- **Scroll-Triggered Reveal & Motion:** Lightweight native `IntersectionObserver` scroll reveals, smooth `CountUp` statistics, and `prefers-reduced-motion` support.
- **Responsive Auto-Loop Project Carousel:** Shows 1 card on mobile with touch swipe, 2 on tablet, and 3 on desktop, plus keyboard (`ArrowLeft`/`ArrowRight`) and pause/play controls.
- **Bilingual Support (`EN` / `IN`):** Instant language switching synced via `localStorage`.
- **Collapsible Experience Timeline:** Keeps the initial view concise with a 1-click toggle to expand all 9 industry, freelance, and apprenticeship roles.
- **Contact & Quick Actions:** One-click **Copy Email**, direct LinkedIn/GitHub links, and pre-filled email inquiry form.
- **SEO & Performance:** Self-hosted `Inter` font, dynamic PNG Open Graph image (`/opengraph-image`), JSON-LD `Person` schema, `robots.txt`, `sitemap.xml`, and security headers.

## Project Experience

- **Photo Container** *(Flutter, C#, REST API, Camera Integration, QR Code)* — Operational container and IML photo documentation mobile app with QR scanning, compression, timestamp watermarking, and local drafts.
- **Heavy Equipment Tracking** *(Flutter, REST API, Camera Integration, QR Code)* — Field hour-meter and service tracking app with QR check-in, RBAC, and timestamped photo verification.
- **AS Nusa Trans** *(Flutter, Supabase, Firebase)* — Logistics operations mobile dashboard automating pricing, driver expenses, invoicing, push notifications, and RBAC workflows.
- **HealthEase Clinic** *(Next.js, Prisma, PostgreSQL, Supabase, Flutter)* — Multi-role digital clinic management platform syncing web and Android apps with RBAC, medical records, billing, and QR integration.
- **CashFlow** *(Kotlin, Jetpack Compose, Supabase)* — Android finance app with income/expense analytics, AI-based financial insights, debt tracking, and cloud sync.

## Supporting Experience

Beyond core software engineering, the portfolio also highlights practical experience in web application security testing & penetration testing, WordPress/website administration, digital content workflows, and live broadcast/LED production (`OBS`, `ProPresenter`, `Resolume Arena`).

## Tech Stack

- **Framework:** Next.js 16 (App Router) & React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 (modular tokens, surfaces, and animations)
- **Icons:** Lucide React
- **Motion & Effects:** Native `IntersectionObserver` reveal, CSS transitions, and `CountUp`
- **SEO & Metadata:** Open Graph PNG (`next/og`), JSON-LD `Person`, `robots.ts`, `sitemap.ts`

## Project Structure

```text
src/
├── app/            # App Router pages, layout, loading, metadata, OG image
├── components/     # Layout, motion, UI primitives, and page sections
├── data/           # Profile, projects, and EN/IN locale copy
├── hooks/          # Shared useInView and useReducedMotion hooks
├── lib/            # Utilities and compatibility re-exports
└── styles/         # Modular tokens, surfaces, and animations CSS
```

## Documentation Assets

Visual slots in the Supporting Background / Operations section currently use SVGs in `public/images/operations/` and can be replaced with real project screenshots or field documentation anytime.

## Contact

**Andreas Natanael Irawan**  
Malang, Indonesia  
Email: `andreasnath04@gmail.com`  
LinkedIn: [linkedin.com/in/andreasnatanaelirawan](https://www.linkedin.com/in/andreasnatanaelirawan)  
GitHub: [github.com/yassnath](https://github.com/yassnath)
