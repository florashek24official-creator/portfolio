"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react"
import { ChevronsDown } from "lucide-react"
import { useIntro } from "@/components/sections/intro-shell"
import PendulumWipeHero from "@/components/ui/pendulum-wipe-hero"
import SideRays from "@/components/SideRays"

const GREETING = "Hi, I'm Shekinah."

const QUESTIONS = ["I BUILD\n WEB APPLICATIONS"]

const ANSWERS = ["FULL-STACK\nDEVELOPER."]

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
  const { docked, markTyped, reduce } = useIntro()
  const { scrollY } = useScroll()
  const [covered, setCovered] = useState(false)
  const everCovered = useRef(false)

  // 0 → 1 across the distance About needs to fully cover the hero (100svh)
  const progress = useTransform(scrollY, (y) => {
    const vh = typeof window === "undefined" ? 900 : window.innerHeight
    return Math.min(1, Math.max(0, y / vh))
  })
  const scale = useTransform(progress, [0, 1], [1, 0.92])
  const recedeOpacity = useTransform(progress, [0, 0.9], [1, 0.25])
  const lift = useTransform(progress, [0, 1], ["0%", "-6%"])
  const blur = useTransform(progress, [0, 1], ["blur(0px)", "blur(6px)"])

  useMotionValueEvent(progress, "change", (v) => {
    const next = v >= 0.985
    if (next) everCovered.current = true
    setCovered((prev) => (prev === next ? prev : next))
  })

  return (
    <section
      aria-label="Introduction"
      className="sticky top-0 z-0 min-h-svh w-full bg-[#080808] text-[#F2F0EA]"
    >
      {/* Initial typing intro that glides into the navbar */}
      {!docked && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#080808] px-6">
          <TypedGreeting onDone={markTyped} />
        </div>
      )}

      {/* Scroll-linked recede: hero scales back, fades and softens as About slides over it */}
      <motion.div
        style={
          reduce
            ? undefined
            : {
                scale,
                opacity: recedeOpacity,
                y: lift,
                filter: blur,
                transformOrigin: "50% 100%",
                willChange: "transform, opacity, filter",
              }
        }
        className="w-full"
      >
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
          hideCharm
          mode="once"
          onceDelay={1.0}
          autoplay={docked}
          questions={QUESTIONS}
          answers={ANSWERS}
          answerBackdrop={
            covered ? null : (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
              >
                <SideRays
                  rayColor1="#A3E635"
                  rayColor2="#F2F0EA"
                  blend={0.35}
                  origin="top-right"
                  speed={1.8}
                  intensity={1.5}
                  spread={2.2}
                  density={5}
                  sharpness={0.55}
                  falloff={1.5}
                  glow={0.9}
                  dust={0}
                  intro={!everCovered.current}
                  followMouse={!reduce}
                  mouseInfluence={0.45}
                  opacity={0.85}
                />
              </div>
            )
          }
          tagline="Building web applications with modern technologies and thoughtful engineering."
          ctaLabel="View Projects"
          ctaHref="#projects"
          secondaryCtaLabel="Scroll to Explore"
          secondaryCtaHref="#about"
          secondaryCtaIcon={
            <motion.span
              aria-hidden="true"
              animate={reduce ? undefined : { y: [-2, 3, -2] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="flex"
            >
              <ChevronsDown className="h-4 w-4" />
            </motion.span>
          }
          theme={{
            darkBg: "#F2F0EA",
            darkFg: "#080808",
            lightBg: "#080808",
            lightFg: "#F2F0EA",
            darkCtaBg: "#080808",
            darkCtaFg: "#FFFFFF",
            lightCtaBg: "#A3E635",
            lightCtaFg: "#080808",
          }}
        />
      </motion.div>
      </motion.div>
    </section>
  )
}
