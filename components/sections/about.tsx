"use client"

import { useEffect, useRef, type PointerEvent as ReactPointerEvent, type ReactNode } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import {
  ArrowUpRight,
  Blocks,
  CreditCard,
  Download,
  LayoutDashboard,
  MapPin,
  Server,
  Sparkles,
} from "lucide-react"
import { LogoMark } from "@/components/ui/logo"
import { GroupLogo, TechLogo } from "@/components/ui/tech-icons"
import { siteConfig } from "@/lib/constants"

gsap.registerPlugin(ScrollTrigger, SplitText)

const skillGroups = [
  {
    name: "MERN Stack",
    skills: ["MongoDB", "Express.js", "React", "Node.js"],
  },
  {
    name: "Frontend",
    skills: ["Next.js", "TypeScript", "Tailwind CSS", "Redux", "Vite"],
  },
  {
    name: "Backend",
    skills: ["PHP", "REST APIs", "Python", "Django", "Flask"],
  },
  {
    name: "Database",
    skills: ["MongoDB", "MySQL", "SQL"],
  },
  {
    name: "Cloud & Deployment",
    skills: ["AWS", "Vercel", "Git", "Deployment"],
  },
  {
    name: "Integrations",
    skills: ["Payment Gateways", "API Integration", "AWS S3"],
  },
]

const focusAreas = [
  {
    title: "ERP & Workflows",
    detail: "Operational portals, admissions & multi-step business logic",
    icon: Blocks,
  },
  {
    title: "Dashboards & KPIs",
    detail: "Data-driven admin interfaces & real-time reporting views",
    icon: LayoutDashboard,
  },
  {
    title: "Payment Systems",
    detail: "Secure checkout flows, reconciliation & gateway integrations",
    icon: CreditCard,
  },
  {
    title: "APIs & Data Layer",
    detail: "RESTful services, schema design & reliable backend systems",
    icon: Server,
  },
]

const principles = [
  {
    code: "01",
    title: "End-to-End Ownership",
    text: "From database schema and API contracts to responsive UI polish.",
  },
  {
    code: "02",
    title: "Built for Real Workflows",
    text: "Software shaped around reliability, clarity, and day-to-day usability.",
  },
  {
    code: "03",
    title: "Clean, Maintainable Code",
    text: "Modular TypeScript & React patterns that stay easy to extend.",
  },
]

function SpotlightCard({
  children,
  className = "",
  light = false,
}: {
  children: ReactNode
  className?: string
  light?: boolean
}) {
  const cardRef = useRef<HTMLDivElement>(null)

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty("--cx", `${(e.clientX - rect.left).toFixed(1)}px`)
    el.style.setProperty("--cy", `${(e.clientY - rect.top).toFixed(1)}px`)
  }

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className={`group relative overflow-hidden rounded-2xl border transition-colors duration-300 ${light
        ? "border-[#080808]/10 bg-[#F2F0EA] text-[#080808]"
        : "border-[#F2F0EA]/10 bg-[#101010] text-[#F2F0EA] hover:border-[#A3E635]/35"
        } ${className}`}
    >
      {/* Scoped cursor-tracking spotlight (card node only, zero global style recalculation) */}
      {!light && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(380px circle at var(--cx, 50%) var(--cy, 50%), rgba(163, 230, 53, 0.09), transparent 70%)",
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}

export function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const profileRef = useRef<HTMLDivElement>(null)
  const manifestoRef = useRef<HTMLHeadingElement>(null)
  const bentoRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "expo.out",
            scrollTrigger: {
              trigger: headerRef.current,
              start: "top 90%",
            },
          }
        )
      }

      if (profileRef.current) {
        gsap.fromTo(
          profileRef.current,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "expo.out",
            scrollTrigger: {
              trigger: profileRef.current,
              start: "top 85%",
            },
          }
        )
      }

      if (manifestoRef.current) {
        const split = new SplitText(manifestoRef.current, { type: "words" })
        gsap.fromTo(
          split.words,
          { color: "rgba(242, 240, 234, 0.2)" },
          {
            color: "rgba(242, 240, 234, 1)",
            ease: "none",
            stagger: 0.08,
            scrollTrigger: {
              trigger: manifestoRef.current,
              start: "top 85%",
              end: "bottom 45%",
              scrub: true,
            },
          }
        )
      }

      if (bentoRef.current) {
        const cards = bentoRef.current.querySelectorAll("[data-bento-card]")
        gsap.fromTo(
          cards,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: "expo.out",
            scrollTrigger: {
              trigger: bentoRef.current,
              start: "top 85%",
            },
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative z-10 w-full overflow-x-clip rounded-t-[2rem] bg-[#080808] py-20 text-[#F2F0EA] selection:bg-[#A3E635] selection:text-[#080808] md:rounded-t-[2.5rem] md:py-36"
    >
      {/* Curtain top edge: lime hairline highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-[#A3E635]/70 to-transparent"
      />
      {/* Soft inner glow beneath the curtain edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-40 rounded-t-[2rem] bg-gradient-to-b from-[#A3E635]/[0.06] to-transparent md:rounded-t-[2.5rem]"
      />

      {/* Subtle matte noise */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.03] mix-blend-screen"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Section Header */}
        <div
          ref={headerRef}
          className="mb-12 flex items-center justify-between gap-6 border-t border-[#F2F0EA]/15 pt-6 md:mb-16"
        >
          <div className="flex items-center gap-5">
            <span className="font-mono text-xs tracking-widest text-[#A3E635]">
              [ 01 ]
            </span>
            <span className="font-mono text-xs tracking-[0.28em] text-[#F2F0EA]/60 uppercase">
              About &amp; Capabilities
            </span>
          </div>
          <span className="hidden font-mono text-[11px] tracking-[0.2em] text-[#F2F0EA]/35 uppercase sm:inline">
            Profile // Stack
          </span>
        </div>

        {/* Hybrid Split: Sticky Identity Card + Bento Grid */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[340px_1fr] xl:grid-cols-[370px_1fr] xl:gap-8">
          {/* Left Column: Sticky Monogram Identity Card (compact on mobile, showcase on desktop) */}
          <div ref={profileRef} className="lg:sticky lg:top-28">
            <SpotlightCard className="p-5 sm:p-7 md:p-8">
              {/* Desktop Architectural Monogram Showcase */}
              <div className="relative mb-7 hidden h-44 w-full items-center justify-center overflow-hidden rounded-xl border border-[#F2F0EA]/10 bg-[#080808] lg:flex">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-35"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(242,240,234,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(242,240,234,0.08) 1px, transparent 1px)",
                    backgroundSize: "28px 28px",
                    maskImage:
                      "radial-gradient(circle at center, black 30%, transparent 80%)",
                    WebkitMaskImage:
                      "radial-gradient(circle at center, black 30%, transparent 80%)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="absolute h-32 w-32 rounded-full border border-dashed border-[#A3E635]/25"
                />
                <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl shadow-[0_0_40px_-8px_rgba(163,230,53,0.4)]">
                  <LogoMark className="h-20 w-20" />
                </div>
                <span className="absolute top-3 left-3 font-mono text-[10px] tracking-[0.2em] text-[#F2F0EA]/30 uppercase">
                  ID // DEV
                </span>
                <span className="absolute right-3 bottom-3 font-mono text-[10px] tracking-[0.2em] text-[#A3E635]/60 uppercase">
                  FULL-STACK
                </span>
              </div>

              {/* Name & Title (with compact LogoMark inline on mobile/tablet) */}
              <div className="flex items-center gap-4 lg:block">
                <div className="shrink-0 rounded-xl shadow-[0_0_24px_-6px_rgba(163,230,53,0.35)] lg:hidden">
                  <LogoMark className="h-13 w-13" />
                </div>
                <div className="min-w-0 space-y-1">
                  <h2 className="truncate text-lg font-semibold tracking-tight text-[#F2F0EA] sm:text-xl">
                    {siteConfig.name}
                  </h2>
                  <p className="font-mono text-[11px] tracking-[0.13em] text-[#F2F0EA]/55 uppercase sm:text-xs">
                    {siteConfig.title}
                  </p>
                </div>
              </div>

              {/* Meta rows */}
              <div className="my-6 space-y-3 border-y border-[#F2F0EA]/10 py-5 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] tracking-[0.16em] text-[#F2F0EA]/45 uppercase">
                    Location
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#F2F0EA]/85">
                    <MapPin className="h-3.5 w-3.5 text-[#A3E635]" aria-hidden="true" />
                    {siteConfig.location}
                  </span>
                </div>

                {siteConfig.available && (
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] tracking-[0.16em] text-[#F2F0EA]/45 uppercase">
                      Status
                    </span>
                    <span className="inline-flex items-center gap-2 text-xs text-[#F2F0EA]/85">
                      <span className="relative flex h-2 w-2" aria-hidden="true">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#A3E635] opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#A3E635]" />
                      </span>
                      Available for work
                    </span>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <a
                  href="#contact"
                  className="p-1 group relative inline-flex h-12 flex-1 items-center justify-center gap-2 overflow-hidden rounded-full bg-[#A3E635] px-6 text-xs font-semibold tracking-[0.08em] text-[#080808] uppercase shadow-[0_0_0_0_rgba(163,230,53,0)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_-6px_rgba(163,230,53,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] active:translate-y-0 active:scale-[0.98]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                  />
                  <span className="relative">Let&apos;s Talk</span>
                  <ArrowUpRight
                    className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href="/assets/resume/Resume_Shekinah.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="p-1 group inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-[#F2F0EA]/20 bg-[#F2F0EA]/[0.03] px-6 font-mono text-xs tracking-[0.14em] text-[#F2F0EA] uppercase backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A3E635]/60 hover:bg-[#A3E635]/[0.06] hover:text-[#A3E635] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] active:translate-y-0 active:scale-[0.98]"
                >
                  <span>Download Resume</span>
                  <Download
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </SpotlightCard>
          </div>

          {/* Right Column: Bento Grid */}
          <div
            ref={bentoRef}
            className="grid grid-cols-1 gap-5 md:grid-cols-6"
          >
            {/* Card 1: Manifesto (Full Width) */}
            <div data-bento-card className="md:col-span-6">
              <SpotlightCard className="p-7 sm:p-9 md:p-11">
                <div className="mb-5 flex items-center gap-2.5 font-mono text-[11px] tracking-[0.22em] text-[#A3E635] uppercase">
                  <span>Overview</span>
                </div>
                <h3
                  ref={manifestoRef}
                  className="text-[clamp(1.45rem,2.5vw,2.35rem)] leading-[1.32] font-medium tracking-[-0.02em] text-[#F2F0EA]"
                >
                  I’m a software developer focused on building modern web
                  applications, dashboards, and backend systems. I work across
                  the stack to turn complex requirements into reliable and
                  maintainable software.
                </h3>
              </SpotlightCard>
            </div>

            {/* Card 2: Contrasting Light Card (#F2F0EA) — What I Build */}
            <div data-bento-card className="md:col-span-3">
              <SpotlightCard light className="h-full p-7 sm:p-8">
                <div className="mb-6 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.22em] text-[#080808]/60 uppercase">
                    What I Build
                  </span>
                  <span className="rounded-full bg-[#080808] px-2.5 py-0.5 font-mono text-[10px] tracking-[0.14em] text-[#A3E635] uppercase">
                    Core Focus
                  </span>
                </div>

                <div className="space-y-4">
                  {focusAreas.map((area) => {
                    const Icon = area.icon
                    return (
                      <div
                        key={area.title}
                        className="flex items-start gap-3.5 border-b border-[#080808]/10 pb-3.5 last:border-none last:pb-0"
                      >
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#080808] text-[#A3E635]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-[#080808]">
                            {area.title}
                          </h4>
                          <p className="mt-0.5 text-xs leading-relaxed text-[#080808]/65">
                            {area.detail}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </SpotlightCard>
            </div>

            {/* Card 3: Dark Card — Engineering Approach */}
            <div data-bento-card className="md:col-span-3">
              <SpotlightCard className="h-full p-7 sm:p-8">
                <div className="mb-6 flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-[0.22em] text-[#A3E635] uppercase">
                    How I Work
                  </span>
                  <span className="font-mono text-[11px] text-[#F2F0EA]/35">
                    03 Principles
                  </span>
                </div>

                <div className="space-y-5">
                  {principles.map((item) => (
                    <div
                      key={item.code}
                      className="border-b border-[#F2F0EA]/10 pb-4 last:border-none last:pb-0"
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-xs text-[#A3E635]">
                          {item.code}
                        </span>
                        <h4 className="text-sm font-semibold text-[#F2F0EA]">
                          {item.title}
                        </h4>
                      </div>
                      <p className="mt-1.5 pl-7 text-xs leading-relaxed text-[#F2F0EA]/60">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </div>

            {/* Card 4: Technologies & Stack (All 6 Groups Kept) */}
            <div data-bento-card className="md:col-span-6">
              <SpotlightCard className="p-7 sm:p-9">
                <div className="mb-7 flex flex-wrap items-center justify-between gap-4 border-b border-[#F2F0EA]/10 pb-5">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs tracking-widest text-[#A3E635]">
                      [ 02 ]
                    </span>
                    <span className="font-mono text-xs tracking-[0.24em] text-[#F2F0EA]/70 uppercase">
                      Technologies &amp; Stack
                    </span>
                  </div>
                  <span className="font-mono text-[11px] tracking-[0.16em] text-[#F2F0EA]/40 uppercase">
                    6 Domains
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {skillGroups.map((group, idx) => (
                    <div
                      key={group.name}
                      className="rounded-xl border border-[#F2F0EA]/[0.08] bg-[#080808]/60 p-5 transition-colors duration-300 hover:border-[#A3E635]/30"
                    >
                      <div className="mb-3.5 flex items-center justify-between">
                        <h4 className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.18em] text-[#F2F0EA]/85 uppercase">
                          <GroupLogo
                            name={group.name}
                            className="h-3.5 w-3.5 text-[#A3E635]"
                          />
                          <span>{group.name}</span>
                        </h4>
                        <span className="font-mono text-[10px] text-[#F2F0EA]/30">
                          0{idx + 1}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {group.skills.map((skill) => (
                          <span
                            key={skill}
                            className="group/chip inline-flex items-center gap-1.5 rounded-full border border-[#F2F0EA]/12 bg-[#141414] px-3 py-1 font-mono text-[11px] tracking-[0.06em] text-[#F2F0EA]/75 transition-colors duration-200 hover:border-[#A3E635]/50 hover:bg-[#A3E635]/10 hover:text-[#A3E635]"
                          >
                            <TechLogo
                              name={skill}
                              className="h-3.5 w-3.5 shrink-0 text-[#F2F0EA]/60 transition-colors duration-200 group-hover/chip:text-[#A3E635]"
                            />
                            <span>{skill}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
