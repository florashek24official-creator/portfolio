"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { motion, useScroll, useMotionValueEvent } from "motion/react"
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
  NavbarButton,
} from "@/components/ui/resizable-navbar"
import { useIntro } from "@/components/sections/intro-shell"

const navItems = [
  { name: "About", link: "#about" },
  { name: "Experience", link: "#experience" },
  { name: "Projects", link: "#projects" },
  { name: "Contact", link: "#contact" },
]

const DOCK_EASE = [0.65, 0, 0.35, 1] as const
const REVEAL_EASE = [0.22, 1, 0.36, 1] as const

function BrandLogo({
  docked,
  reduce,
  scrolled,
  lightMode,
  sharedLayout = false,
}: {
  docked: boolean
  reduce: boolean
  scrolled: boolean
  lightMode: boolean
  sharedLayout?: boolean
}) {
  return (
    <Link
      href="/"
      className="relative z-20 flex shrink-0 items-center gap-3 group min-h-8"
    >
      {docked && (
        <>
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              delay: reduce ? 0 : 0.45,
              duration: reduce ? 0 : 0.4,
              ease: REVEAL_EASE,
            }}
            className={`flex h-8 w-8 items-center justify-center border text-xs font-semibold tracking-tight transition-all duration-300 ${
              lightMode
                ? "border-[#080808]/25 text-[#080808] group-hover:border-[#080808] group-hover:bg-[#080808] group-hover:text-[#A3E635]"
                : "border-[#F2F0EA]/15 text-[#A3E635] group-hover:border-[#A3E635] group-hover:bg-[#A3E635] group-hover:text-[#080808]"
            }`}
          >
            S
          </motion.div>
          <motion.span
            layoutId={sharedLayout ? "intro-greeting" : undefined}
            initial={
              lightMode && !reduce
                ? { color: "#F2F0EA" }
                : undefined
            }
            animate={
              lightMode
                ? { color: "#080808" }
                : undefined
            }
            transition={{
              layout: { duration: reduce ? 0 : 0.95, ease: DOCK_EASE },
              color: { delay: reduce ? 0 : 0.45, duration: reduce ? 0 : 0.55 },
            }}
            className={`font-mono text-xs tracking-[0.14em] whitespace-nowrap ${
              lightMode ? "text-[#080808]" : "text-[#F2F0EA]/85"
            }`}
          >
            {scrolled ? (
              <span className="uppercase tracking-[0.18em]">Shekinah</span>
            ) : (
              <>
                Hi, I&apos;m Shekinah
                <span className={lightMode ? "text-[#080808]" : "text-[#A3E635]"}>
                  .
                </span>
              </>
            )}
          </motion.span>
        </>
      )}
    </Link>
  )
}

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const { docked, reduce } = useIntro()
  const { scrollY } = useScroll()
  const lightLayerRef = useRef<HTMLDivElement>(null)

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 100)
  })

  // The light copy is a purely visual mirror: keep it out of the tab order.
  useEffect(() => {
    lightLayerRef.current
      ?.querySelectorAll<HTMLElement>("a, button")
      .forEach((el) => el.setAttribute("tabindex", "-1"))
  })

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const match = navItems.find((n) => n.link === `#${e.target.id}`)
            if (match) setActive(match.name)
          }
        })
      },
      { threshold: 0.45 }
    )
    navItems.forEach(({ link }) => {
      const el = document.querySelector(link)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  const renderNav = (light: boolean) => (
    <Navbar
      className={`absolute inset-x-0 top-0 px-4 pt-4 ${
        light ? "" : "pointer-events-auto"
      }`}
    >
      {/* Desktop Navigation */}
      <NavBody>
        <BrandLogo
          docked={docked}
          reduce={reduce}
          scrolled={scrolled}
          lightMode={light}
          sharedLayout={light}
        />

        <motion.div
          initial={reduce ? false : { opacity: 0, y: -6 }}
          animate={docked ? { opacity: 1, y: 0 } : { opacity: 0, y: -6 }}
          transition={{
            delay: reduce ? 0 : 0.5,
            duration: reduce ? 0 : 0.55,
            ease: REVEAL_EASE,
          }}
          className={`absolute inset-0 ${docked ? "" : "pointer-events-none"}`}
        >
          <NavItems
            items={navItems}
            activeItem={active}
            lightMode={light}
            onItemClick={(name) => setActive(name)}
          />
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: -6 }}
          animate={docked ? { opacity: 1, y: 0 } : { opacity: 0, y: -6 }}
          transition={{
            delay: reduce ? 0 : 0.6,
            duration: reduce ? 0 : 0.55,
            ease: REVEAL_EASE,
          }}
          className={`relative z-20 flex items-center gap-3 ${
            docked ? "" : "pointer-events-none"
          }`}
        >
          <NavbarButton
            href="/assets/resume/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download
            variant="secondary"
            className={`rounded-full border bg-transparent px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] transition-colors duration-200 ${
              light
                ? "border-[#080808]/35 text-[#080808] hover:bg-[#080808] hover:text-[#A3E635]"
                : "border-[#A3E635]/35 text-[#A3E635] hover:bg-[#A3E635] hover:text-[#080808]"
            }`}
          >
            Resume
          </NavbarButton>
        </motion.div>
      </NavBody>

      {/* Mobile Navigation */}
      <MobileNav>
        <MobileNavHeader>
          <BrandLogo
            docked={docked}
            reduce={reduce}
            scrolled={scrolled}
            lightMode={light}
          />
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={docked ? { opacity: 1 } : { opacity: 0 }}
            transition={{
              delay: reduce ? 0 : 0.5,
              duration: reduce ? 0 : 0.45,
            }}
            className={docked ? "" : "pointer-events-none"}
          >
            <MobileNavToggle
              isOpen={isMobileMenuOpen}
              lightMode={light}
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            />
          </motion.div>
        </MobileNavHeader>

        <MobileNavMenu
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        >
          <div className="flex w-full flex-col gap-1">
            {navItems.map((item, idx) => {
              const isActive = active === item.name
              return (
                <a
                  key={`mobile-link-${idx}`}
                  href={item.link}
                  onClick={() => {
                    setActive(item.name)
                    setIsMobileMenuOpen(false)
                  }}
                  className="group flex w-full items-center justify-between border-b border-[#F2F0EA]/10 py-4 transition-colors duration-200"
                >
                  <span
                    className="font-mono text-xs uppercase tracking-[0.2em] transition-colors duration-200"
                    style={{ color: isActive ? "#A3E635" : "#F2F0EA" }}
                  >
                    {item.name}
                  </span>
                  <span className="font-mono text-xs text-[#929292]/50 group-hover:text-[#A3E635]">
                    0{idx + 1}
                  </span>
                </a>
              )
            })}
          </div>

          <div className="mt-2 flex w-full flex-col gap-3">
            <NavbarButton
              href="/assets/resume/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download
              onClick={() => setIsMobileMenuOpen(false)}
              variant="secondary"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-[#A3E635]/35 bg-transparent py-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#A3E635] hover:bg-[#A3E635] hover:text-[#080808]"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-4 w-4" />
            </NavbarButton>
          </div>
        </MobileNavMenu>
      </MobileNav>
    </Navbar>
  )

  return (
    <>
      {/*
        Face R (right of cord) is the initial light question face; Face L (left
        of cord) is the final dark answer face. Clip the dark navbar to --pwh-clip-l
        and the light navbar to --pwh-clip-r so the nav inverts in lock-step with
        the single wipe and finishes on the dark navbar. Once scrolled, the dark
        copy shows alone, unclipped.
      */}
      <div
        data-pwh-clip="l"
        data-pwh-scrolled={scrolled ? "true" : "false"}
        className="pointer-events-none fixed inset-0 z-50 will-change-[clip-path]"
        style={scrolled ? { clipPath: "none" } : undefined}
      >
        {renderNav(false)}
      </div>
      <div
        ref={lightLayerRef}
        data-pwh-clip="r"
        data-pwh-scrolled={scrolled ? "true" : "false"}
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-50 will-change-[clip-path] ${
          scrolled ? "hidden" : ""
        }`}
      >
        {renderNav(true)}
      </div>
    </>
  )
}
