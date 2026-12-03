"use client"

import { useMemo, useRef, useState } from "react"
import { AnimatePresence, motion, useInView } from "framer-motion"
import { ExternalLink, Github, Lock } from "lucide-react"
import { getAllProjects } from "@/lib/data/projects"
import {
  LiquidGlassCarousel,
  type LiquidGlassCarouselItem,
} from "@/components/ui/liquid-glass-carousel"

const FALLBACK_IMAGES = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&h=1200&q=85&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&h=1200&q=85&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=900&h=1200&q=85&auto=format&fit=crop",
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
}

export function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })
  const projects = useMemo(() => getAllProjects(), [])
  const [activeIndex, setActiveIndex] = useState(0)

  const carouselItems = useMemo<LiquidGlassCarouselItem[]>(
    () =>
      projects.map((project, idx) => ({
        title: project.title,
        description: project.description,
        stack: project.stack,
        href: project.githubUrl,
        liveUrl: project.liveUrl,
        src:
          project.videoUrls?.[0] ??
          project.videoUrl ??
          FALLBACK_IMAGES[idx % FALLBACK_IMAGES.length],
      })),
    [projects],
  )

  const activeProject = projects[activeIndex] ?? projects[0]

  return (
    <section
      id="projects"
      className="relative z-10 w-full overflow-hidden bg-[#0a0a0a] py-20 text-[#f0ece3] selection:bg-[#b8ff35] selection:text-[#0a0a0a] md:py-28"
    >
      {/* Ambient top-right diagonal lime glass light streak */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 -right-24 z-0 h-56 w-[420px] -rotate-[32deg] bg-gradient-to-r from-transparent via-[#b8ff35]/15 to-transparent blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-36 -right-16 z-0 h-px w-[340px] -rotate-[32deg] bg-gradient-to-r from-transparent via-[#b8ff35]/55 to-transparent"
      />

      <motion.div
        ref={sectionRef}
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="relative z-10 flex w-full flex-col gap-10 md:gap-12"
      >
        {/* Section Header */}
        <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-8 px-6 md:px-12">
          <div className="flex items-center justify-between gap-6 border-t border-[#f0ece3]/20 pt-6">
            <div className="flex items-center gap-6">
              <span className="font-mono text-sm tracking-widest text-[#b8ff35]">
                [ 02 ]
              </span>
              <span className="text-sm font-light tracking-[0.3em] text-[#f0ece3]/60 uppercase">
                Selected Works
              </span>
            </div>
            <span className="hidden font-mono text-[11px] tracking-[0.2em] text-[#f0ece3]/40 uppercase sm:inline">
              Drag to Explore // Click to Focus
            </span>
          </div>

          <div className="max-w-3xl text-left">
            <motion.h2
              variants={itemVariants}
              className="mb-5 text-[clamp(2.5rem,5vw,5rem)] leading-[0.95] font-black tracking-tight uppercase"
            >
              Featured <br />
              <span className="text-[#b8ff35]">Projects.</span>
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-base leading-relaxed font-light text-[#f0ece3]/60 md:text-lg"
            >
              A selection of production applications and full-stack projects
              I&apos;ve built and contributed to, covering admissions,
              dashboards, payments, APIs, and data-driven workflows.
            </motion.p>
          </div>
        </div>

        {/* Full-Width 3D Curved Perspective Fan Carousel */}
        <div className="w-full">
          <LiquidGlassCarousel
            items={carouselItems}
            lensColor="#b8ff35"
            captureVerticalWheel={false}
            onActiveChange={setActiveIndex}
          />
        </div>

        {/* Bottom Editorial Active-Project Strip */}
        {activeProject && (
          <div className="mx-auto w-full max-w-[1600px] px-6 md:px-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 items-start gap-8 border-t border-[#f0ece3]/15 pt-8 lg:grid-cols-12 lg:items-center"
              >
                <div className="space-y-3 lg:col-span-6 lg:pr-8">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full border border-[#b8ff35]/35 bg-[#b8ff35]/10 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-[#b8ff35] uppercase">
                      {activeProject.type}
                    </span>
                    {activeProject.status === "Live" && (
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-[#b8ff35] uppercase">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#b8ff35]" />
                        Live
                      </span>
                    )}
                    {activeProject.year && (
                      <span className="font-mono text-xs text-[#f0ece3]/40">
                        {activeProject.year}
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl font-bold tracking-tight text-[#f0ece3] uppercase md:text-3xl">
                    {activeProject.title}
                  </h3>

                  <p className="max-w-xl text-sm leading-relaxed font-light text-[#f0ece3]/65 md:text-base">
                    {activeProject.description}
                  </p>
                </div>

                <div className="flex flex-col gap-5 lg:col-span-6 lg:items-end lg:border-l lg:border-[#f0ece3]/10 lg:pl-10">
                  <div className="flex flex-wrap gap-2 lg:justify-end">
                    {activeProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#f0ece3]/15 px-3 py-1 font-mono text-[10px] tracking-wider text-[#f0ece3]/75 uppercase"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    {activeProject.githubUrl && (
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 rounded-full bg-[#b8ff35] px-6 py-3 font-mono text-xs font-semibold tracking-[0.14em] text-[#0a0a0a] uppercase transition-transform duration-300 hover:-translate-y-0.5"
                      >
                        <Github className="h-3.5 w-3.5" />
                        View GitHub
                      </a>
                    )}
                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={
                          activeProject.githubUrl
                            ? "inline-flex items-center gap-2 rounded-full border border-[#f0ece3]/20 px-5 py-3 font-mono text-xs tracking-[0.14em] text-[#f0ece3] uppercase transition-colors hover:border-[#b8ff35]/60 hover:text-[#b8ff35]"
                            : "inline-flex items-center gap-2 rounded-full bg-[#b8ff35] px-6 py-3 font-mono text-xs font-semibold tracking-[0.14em] text-[#0a0a0a] uppercase transition-transform duration-300 hover:-translate-y-0.5"
                        }
                      >
                        Visit Site
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {!activeProject.githubUrl && !activeProject.liveUrl && (
                      <span className="inline-flex items-center gap-2 rounded-full border border-[#f0ece3]/15 px-5 py-3 font-mono text-xs tracking-[0.14em] text-[#f0ece3]/45 uppercase">
                        <Lock className="h-3.5 w-3.5" />
                        Internal / Private
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </motion.div>
    </section>
  )
}
