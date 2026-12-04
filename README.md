# Shekinah Florance M — Developer Portfolio

**Live Site:** [https://itsshekinah.in](https://itsshekinah.in)

A modern, full-stack developer portfolio built with **Next.js 16**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **GSAP**, **Motion**, **Three.js / WebGL**, and **MongoDB**. Designed around a high-contrast obsidian (`#080808`) and lime (`#b8ff35`) editorial aesthetic with custom shaders, 3D interactions, and a built-in analytics & message dashboard.

---

## Features

- **Interactive Hero & Shared-Layout Intro** — Typewriter greeting that seamlessly docks into the navigation bar, paired with a pendulum-wipe hero, custom WebGL `SideRays` backdrop, and scroll-linked depth recede.
- **About & Capabilities Bento** — Sticky monogram identity card, cursor-tracking spotlight surfaces, GSAP `SplitText` scroll-scrubbed manifesto, and domain-grouped technology stack.
- **Experience Bento Timeline** — Responsive multi-tile breakdown of current full-stack work and internship experience with `prefers-reduced-motion` support.
- **3D Perspective Projects Carousel** — Infinite wrap-around 5-card 3D fan carousel with pointer/touch drag physics, keyboard navigation, live `.mp4` video previews, click-to-focus modal, and synchronized project metadata.
- **WebGL2 Paper-Plane Contact Letter** — Write on a ruled airmail sheet; on submit, inputs are validated and saved to MongoDB before the sheet folds into a 3D WebGL2 paper plane and flies across the viewport.
- **Built-in Admin Panel (`/adminpanel`)** — Password-protected dashboard featuring:
  - **Visitor Analytics**: Active visitors, daily/weekly/monthly traffic, page views, session duration, bounce rate, referrers, device/OS breakdowns, and an interactive **3D Three.js Visitor Globe**.
  - **Bot Filtering**: Next.js `proxy.ts` filters automated crawlers and headless browsers from `/api/analytics/track`.
  - **Inbox Letters**: Searchable contact submissions with unread badges, mark read/unread toggles, `mailto:` quick-reply, and message deletion.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | Next.js 16 (App Router), React 19, TypeScript 5 |
| **Styling & UI** | Tailwind CSS v4, shadcn/ui, Radix UI, Lucide Icons |
| **Motion & 3D** | GSAP (`ScrollTrigger`, `SplitText`), Motion / Framer Motion, Lenis Smooth Scroll, Three.js, Custom WebGL2 Shaders |
| **Backend & Database** | Next.js Route Handlers & Server Actions, MongoDB Atlas (`mongodb`), Zod |
| **Charts & Analytics** | Recharts, Custom Visit Tracker, Vercel Analytics & Speed Insights |

---

## Project Structure

```text
portfolio/
├── app/
│   ├── adminpanel/            # Password-gated Analytics & Inbox dashboard
│   ├── api/
│   │   ├── analytics/         # Session/pageview tracking & aggregated stats
│   │   ├── contact/           # Contact message CRUD (POST, GET, PATCH, DELETE)
│   │   ├── geo/countries/     # GeoJSON country boundaries for 3D globe
│   │   └── health/            # MongoDB connection health check
│   ├── projects/[slug]/       # Dynamic project detail pages
│   ├── globals.css            # Tailwind v4 theme tokens & base utilities
│   ├── layout.tsx             # Root layout, fonts, metadata, providers
│   └── page.tsx               # Main portfolio landing page
├── components/
│   ├── adminpanel/            # Admin login & AnalyticsDashboard + 3D VisitorMap
│   ├── providers/             # SmoothScroll (Lenis), Theme, React Query providers
│   ├── sections/              # Header, Hero, About, Experience, Projects, Contact, Footer
│   └── ui/                    # Reusable UI primitives, PaperPlane, LiquidGlassCarousel
├── hooks/                     # Custom hooks (visitor session tracking, mobile detection)
├── lib/
│   ├── data/projects.ts       # Portfolio project definitions
│   ├── constants.ts           # Site metadata, social links, navigation items
│   ├── mongodb.ts             # Cached MongoDB Atlas client helper
│   └── tracker-utils.ts       # IP geolocation, UA parsing, input sanitization
├── public/                    # Static icons, resume PDF, and project preview videos
├── types/                     # Shared TypeScript interfaces (visitor, message)
└── proxy.ts                   # Bot-filtering proxy for analytics endpoints
```

---

## Getting Started

### 1. Prerequisites

- **Node.js** `>= 20` (see `.nvmrc`)
- **npm** (or `pnpm` / `yarn`)
- A **MongoDB** connection URI (MongoDB Atlas or local instance)

### 2. Installation

```bash
git clone <your-repo-url>
cd portfolio
npm install
```

### 3. Environment Variables

Create a `.env` file in the project root:

```env
# MongoDB Connection String
MONGODB_URI="mongodb+srv://<username>:<password>@<cluster>.mongodb.net/?retryWrites=true&w=majority"

# Admin Panel Password (/adminpanel)
ADMIN_PASSWORD="your-strong-password"

# Public App URLs
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_SITE_URL="https://itsshekinah.in"
```

### 4. Run Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser:
- **Portfolio**: http://localhost:3000
- **Admin Dashboard**: http://localhost:3000/adminpanel
- **DB Health Check**: http://localhost:3000/api/health

### 5. Production Build

```bash
npm run build
npm run start
```

---

## API Overview

| Endpoint | Methods | Description |
| :--- | :--- | :--- |
| `/api/contact` | `POST` | Validates and stores a new contact message (rate-limited per IP). |
| `/api/contact` | `GET`, `PATCH`, `DELETE` | Admin-authenticated endpoints to list, mark read/unread, or delete messages. |
| `/api/analytics/track` | `POST` | Records visitor sessions, page views, and dwell durations. |
| `/api/analytics/stats` | `GET` | Aggregates visitor metrics, charts, and geo coordinates for `/adminpanel`. |
| `/api/health` | `GET` | Verifies MongoDB connectivity and lists active collections. |

---

## Customization

- **Site Profile & Socials**: Update [`lib/constants.ts`](./lib/constants.ts).
- **Projects**: Add or edit entries in [`lib/data/projects.ts`](./lib/data/projects.ts) and place preview videos in `public/assets/video/`.
- **Experience**: Update roles, highlights, and tech stacks in [`components/sections/experience.tsx`](./components/sections/experience.tsx).
- **Resume**: Place your resume PDF in `public/assets/resume/`.

---

## Author

**Shekinah Florance M**  
- Portfolio: [itsshekinah.in](https://itsshekinah.in)  
- GitHub: [@shekinah-bhc](https://github.com/shekinah-bhc)  
- LinkedIn: [Shekinah Florance](https://www.linkedin.com/in/shekinah-florance-ab4449202)
