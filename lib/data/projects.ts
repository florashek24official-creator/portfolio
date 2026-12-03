export interface Project {
  id: string
  slug: string
  title: string
  type: string
  category?: string
  status: 'Live' | 'Seasonal' | 'Private'
  year?: string
  role?: string
  liveUrl?: string
  githubUrl?: string
  client?: string
  stack: string[]
  description: string
  whatIDid: {
    design: string
    frontend: string
    backend: string
  }
  highlights: string[]
  testimonial?: {
    quote: string
    author: string
    role: string
  }
  videoUrl?: string
  videoUrls?: string[]
}

export const projects: Project[] = [
  {
  id: "coinsight",
  slug: "coinsight",
  title: "Coinsight",
  type: "Personal Project",
  category: "Personal Finance Management",
  status: "Live",
  year: "2026",
  role: "Full-Stack Developer",
  liveUrl: "https://coinsight.itsshekinah.in/",
  githubUrl: "https://github.com/florashek24official-creator/coinsight",
  stack: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "shadcn/ui",
    "Supabase",
    "PostgreSQL",
    "Zod",
    "React Hook Form",
    "Recharts"
  ],
  description:
    "A personal finance management platform built to help users track transactions, manage accounts, plan budgets, and monitor savings goals through a unified financial dashboard.",
  whatIDid: {
    design:
      "Designed and implemented a modern financial dashboard with responsive layouts, data visualizations, interactive components, and a consistent UI system using Tailwind CSS and shadcn/ui.",
    frontend:
      "Developed the application using Next.js, React, and TypeScript. Implemented authentication flows, account management, transaction tracking, transfers, category management, budget planning, and savings goal interfaces.",
    backend:
      "Integrated Supabase PostgreSQL and authentication with server-side rendering. Implemented secure data operations, validation, database migrations, financial calculations, and data integrity constraints."
  },
  highlights: [
    "Built a full-stack personal finance management platform",
    "Implemented authentication and account management",
    "Developed transaction tracking and account transfers",
    "Built budget management with financial analytics",
    "Implemented savings goals and progress tracking",
    "Designed PostgreSQL database structures with data integrity constraints",
    "Integrated Supabase authentication and server-side operations"
  ],
   videoUrl: "/assets/video/coinsight.mp4"
},
  {
    id: "wedding-invite-platform",
    slug: "wedding-invite-platform",
    title: "Wedding Invite & RSVP",
    type: "Full-Stack Project",
    category: "Full-Stack Web Application",
    status: "Live",
    year: "2026",
    role: "Full-Stack Developer",
    liveUrl: "https://invite.itsshekinah.in",
    githubUrl: "https://github.com/florashek24official-creator/wedding-invite",
    stack: [
      "Next.js",
      "MongoDB",
      "TypeScript",
      "Tailwind CSS",
      "REST APIs"
    ],
    description:
      "A full-stack interactive digital wedding invitation platform featuring real-time RSVP management, guest tracking, and built-in visitor analytics.",
    whatIDid: {
      design:
        "Crafted an interactive, mobile-first invitation experience paired with a clean analytics dashboard for RSVP and visitor insights.",
      frontend:
        "Built responsive animated invitation sections, interactive RSVP submission flows, and real-time analytics views in Next.js and TypeScript.",
      backend:
        "Designed Next.js API routes backed by MongoDB to store guest RSVPs, track unique visitor sessions, and aggregate RSVP and traffic metrics."
    },
    highlights: [
      "Built end-to-end RSVP collection and guest analytics",
      "Implemented real-time visitor tracking and traffic insights",
      "Backed by Next.js API routes and MongoDB persistence",
      "Responsive mobile-first invitation experience"
    ],
    videoUrl: "/assets/video/invite.mp4",
    videoUrls: [
      "/assets/video/invite.mp4"
    ]
  },
  {
    id: "reborn-interactive",
    slug: "reborn-interactive",
    title: "Reborn Interactive",
    type: "Professional Work",
    category: "Production Website",
    status: "Live",
    year: "2025",
    role: "Full-Stack Developer",
    liveUrl: "https://reborninteractive.com",
    stack: [
      "Next.js",
      "TypeScript",
      "GSAP",
      "ScrollTrigger",
      "Three.js",
      "i18n"
    ],
    description:
      "A production website developed from scratch with multilingual routing, interactive animations, and custom 3D visual experiences.",
    whatIDid: {
      design:
        "Implemented the visual interface, typography system, responsive layouts, and animation-driven interactions.",
      frontend:
        "Built the application with Next.js and TypeScript, including GSAP and ScrollTrigger interactions, Three.js scenes, and multilingual routing.",
      backend:
        "Structured the Next.js application for maintainability and performance, with optimized rendering and reusable feature modules."
    },
    highlights: [
      "Built from scratch using Next.js and TypeScript",
      "Implemented multilingual routing",
      "Developed GSAP and ScrollTrigger interactions",
      "Integrated custom Three.js visual experiences"
    ],
    videoUrls: [
      "/assets/video/about.mp4",
      "/assets/video/dashboard_globe.mp4"
    ]
  },

  {
    id: "alumni-portal",
    slug: "alumni-portal",
    title: "Alumni Dashboard",
    type: "Professional Work",
    category: "Full-Stack Web Application",
    status: "Private",
    year: "2025",
    role: "Full-Stack Developer",
    client: "Bishop Heber College",
    stack: [
      "React",
      "TypeScript",
      "Redux Toolkit",
      "PHP",
      "MySQL",
      "CCAvenue",
      "AWS S3"
    ],
    description:
      "A full-stack alumni registration and payment platform with document uploads, payment processing, PDF receipts, and administrative transaction tracking.",
    whatIDid: {
      design:
        "Built multi-step registration workflows, fee-related interfaces, and an administrative payment dashboard.",
      frontend:
        "Developed React interfaces with TypeScript and Redux Toolkit, dynamic fee handling, validation, and PDF receipt generation.",
      backend:
        "Implemented PHP/MySQL APIs, CCAvenue payment integration, AWS S3 document storage, and database queries for payment reconciliation."
    },
    highlights: [
      "Integrated CCAvenue payment processing",
      "Implemented AWS S3 document uploads",
      "Generated PDF payment receipts",
      "Built payment tracking and reconciliation workflows"
    ],
    videoUrls: [
      "/assets/video/alumni-dashboard.mp4"
    ]
  },





 
]
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug)
}

export function getAllProjects(): Project[] {
  return projects
}
