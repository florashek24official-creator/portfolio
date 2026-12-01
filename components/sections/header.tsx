"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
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

const navItems = [
  { name: "About", link: "#about" },
  { name: "Experience", link: "#experience" },
  { name: "Projects", link: "#projects" },
  { name: "Contact", link: "#contact" },
]

function BrandLogo() {
  return (
    <Link
      href="/"
      className="relative z-20 flex shrink-0 items-center gap-3 group"
    >
      <div className="flex h-9 w-9 items-center justify-center border border-[#f0ece3]/20 text-sm font-black tracking-tighter text-[#b8ff35] transition-all duration-300 group-hover:border-[#b8ff35] group-hover:bg-[#b8ff35] group-hover:text-[#0a0a0a]">
        S
      </div>
      <span className="hidden min-[400px]:block font-mono text-sm uppercase tracking-[0.15em] text-[#f0ece3]/70 transition-colors duration-300 group-hover:text-[#f0ece3]">
        Shekinah
      </span>
    </Link>
  )
}

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [active, setActive] = useState<string | null>(null)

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

  return (
    <Navbar className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      {/* Desktop Navigation */}
      <NavBody>
        <BrandLogo />
        <NavItems
          items={navItems}
          activeItem={active}
          onItemClick={(name) => setActive(name)}
        />
        <div className="relative z-20 flex items-center gap-3">
          <NavbarButton
            href="/assets/resume/resume.pdf"
            target="_blank"
            download
            variant="secondary"
            className="rounded-full border border-[#b8ff35]/40 bg-transparent px-5 py-2 font-mono text-xs font-medium uppercase tracking-[0.15em] text-[#b8ff35] hover:bg-[#b8ff35] hover:text-[#0a0a0a]"
          >
            Résumé
          </NavbarButton>
        </div>
      </NavBody>

      {/* Mobile Navigation */}
      <MobileNav>
        <MobileNavHeader>
          <BrandLogo />
          <MobileNavToggle
            isOpen={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          />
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
                  className="group flex w-full items-center justify-between border-b border-[#f0ece3]/10 py-4 transition-colors duration-200"
                >
                  <span
                    className="font-mono text-sm uppercase tracking-[0.2em] transition-colors duration-200"
                    style={{ color: isActive ? "#b8ff35" : "#f0ece3" }}
                  >
                    {item.name}
                  </span>
                  <span className="font-mono text-xs text-[#f0ece3]/30 group-hover:text-[#b8ff35]">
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
              download
              onClick={() => setIsMobileMenuOpen(false)}
              variant="secondary"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-[#b8ff35]/40 bg-transparent py-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#b8ff35] hover:bg-[#b8ff35] hover:text-[#0a0a0a]"
            >
              <span>Résumé</span>
              <ArrowUpRight className="h-4 w-4" />
            </NavbarButton>
          </div>
        </MobileNavMenu>
      </MobileNav>
    </Navbar>
  )
}
