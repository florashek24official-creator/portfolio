"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "motion/react"
import { useIntro } from "@/components/sections/intro-shell"
import PendulumWipeHero from "@/components/ui/pendulum-wipe-hero"

const GREETING = "Hi, I'm Shekinah."

const QUESTIONS = [
  "NEED A FULL-STACK\nDEVELOPER?",
];

const ANSWERS = [
  "LET'S BUILD\nTOGETHER.",
];

function TypedGreeting({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0)
  const doneRef = useRef(onDone)

  useEffect(() => {
    doneRef.current = onDone
  })

  useEffect(() => {
    let timer = 0

    const type = (next: number) => {
      setCount(next)

      if (next === GREETING.length) {
        timer = window.setTimeout(() => doneRef.current(), 500)
        return
      }

      const pause = /[,.]/.test(GREETING[next - 1] ?? "") ? 0.18 : 0
      const delay = 0.065 + Math.random() * 0.055 + pause
      timer = window.setTimeout(() => type(next + 1), delay * 1000)
    }

    timer = window.setTimeout(() => type(1), 400)
    return () => clearTimeout(timer)
  }, [])

  const typedText = GREETING.slice(0, count)
  const hasDot = typedText.endsWith(".")
  const bodyText = hasDot ? typedText.slice(0, -1) : typedText

  return (
    <motion.span
      layoutId="intro-greeting"
      aria-hidden
      className="pointer-events-none font-mono text-2xl tracking-[-0.02em] text-[#F2F0EA] whitespace-nowrap sm:text-3xl"
    >
      <span>{bodyText}</span>
      {hasDot && <span className="text-[#A3E635]">.</span>}
      <span className="ml-1 inline-block h-[1em] w-[0.45em] translate-y-[0.12em] bg-[#A3E635] animate-pulse" />
    </motion.span>
  )
}

export function Hero() {
  const { docked, markTyped, reduce, setHeroFace } = useIntro()

  return (
    <section
      aria-label="Introduction"
      className="relative min-h-svh w-full bg-[#080808] text-[#F2F0EA]"
    >
      {/* Initial typing intro that glides into the navbar */}
      {!docked && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#080808] px-6">
          <TypedGreeting onDone={markTyped} />
        </div>
      )}

      {/* Pendulum Wipe Hero revealed once greeting docks into navbar */}
      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        animate={docked ? { opacity: 1 } : { opacity: 0 }}
        transition={{
          delay: reduce ? 0 : 0.45,
          duration: reduce ? 0 : 0.75,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={docked ? "w-full" : "pointer-events-none w-full"}
      >
        <PendulumWipeHero
          height="100svh"
          hideHeader
          autoplay={docked}
          onFaceChange={(face) => setHeroFace(face === "L" ? "light" : "dark")}
          questions={QUESTIONS}
          answers={ANSWERS}
          tagline="Web Developer at Bishop Heber College — building full-stack apps, ERP platforms, dashboards, and data-driven products."
          ctaLabel="View Projects"
          ctaHref="#projects"
          theme={{
            darkBg: "#080808",
            darkFg: "#F2F0EA",
            lightBg: "#F2F0EA",
            lightFg: "#080808",
            darkCtaBg: "#A3E635",
            darkCtaFg: "#080808",
            lightCtaBg: "#080808",
            lightCtaFg: "#FFFFFF",
          }}
        />
      </motion.div>
    </section>
  )
}
