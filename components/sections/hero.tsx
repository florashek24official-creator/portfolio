"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "motion/react"
import { useIntro } from "@/components/sections/intro-shell"
import PendulumWipeHero from "@/components/ui/pendulum-wipe-hero"

const GREETING = "Hi, I'm Shekinah."

const QUESTIONS = [
 "I BUILD\n WEB APPLICATIONS"
];

const ANSWERS = [
 "FULL-STACK\nDEVELOPER."
];

function HeroBackdrop({ reduce }: { reduce: boolean }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reduce) return
    const el = ref.current
    if (!el) return

    let raf = 0
    let targetX = 50
    let targetY = 42
    let currentX = 50
    let currentY = 42
    let active = false

    const tick = () => {
      currentX += (targetX - currentX) * 0.08
      currentY += (targetY - currentY) * 0.08
      el.style.setProperty("--mx", `${currentX.toFixed(2)}%`)
      el.style.setProperty("--my", `${currentY.toFixed(2)}%`)
      if (
        Math.abs(targetX - currentX) > 0.05 ||
        Math.abs(targetY - currentY) > 0.05
      ) {
        raf = requestAnimationFrame(tick)
      } else {
        raf = 0
      }
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      active = true
      targetX = (e.clientX / window.innerWidth) * 100
      targetY = (e.clientY / window.innerHeight) * 100
      if (!raf) raf = requestAnimationFrame(tick)
    }

    const onLeave = () => {
      if (!active) return
      targetX = 50
      targetY = 42
      if (!raf) raf = requestAnimationFrame(tick)
    }

    window.addEventListener("pointermove", onMove, { passive: true })
    document.documentElement.addEventListener("pointerleave", onLeave)
    return () => {
      window.removeEventListener("pointermove", onMove)
      document.documentElement.removeEventListener("pointerleave", onLeave)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [reduce])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={
        {
          "--mx": "50%",
          "--my": "42%",
        } as React.CSSProperties
      }
    >
      {/* Subtle architectural grid, vignetted smoothly into the edges */}
      <div
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(242,240,234,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(242,240,234,0.14) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 70% 62% at 50% 48%, black 20%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 62% at 50% 48%, black 20%, transparent 80%)",
        }}
      />

      {/* Interactive lime-tinted grid highlight tracking the cursor */}
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(163,230,53,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(163,230,53,0.22) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(280px circle at var(--mx) var(--my), black 0%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(280px circle at var(--mx) var(--my), black 0%, transparent 75%)",
        }}
      />

      {/* Soft cursor-following ambient spotlight */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(520px circle at var(--mx) var(--my), rgba(163,230,53,0.085), transparent 68%)",
        }}
      />

      {/* Slow-breathing top-center lime aura */}
      <motion.div
        animate={
          reduce
            ? undefined
            : {
                scale: [1, 1.08, 1],
                opacity: [0.55, 0.85, 0.55],
              }
        }
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[12%] left-1/2 h-[420px] w-[680px] -translate-x-1/2 rounded-full blur-[110px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(163,230,53,0.12) 0%, rgba(163,230,53,0.03) 45%, transparent 72%)",
        }}
      />

      {/* Subtle warm off-white lower ambient horizon */}
      <div
        className="absolute -bottom-32 left-1/2 h-[320px] w-[760px] -translate-x-1/2 rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(242,240,234,0.05) 0%, transparent 70%)",
        }}
      />

      {/* Fine matte film grain for editorial depth */}
      <div
        className="absolute inset-0 opacity-[0.035] mix-blend-screen"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  )
}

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
          hideCharm
          mode="once"
          onceDelay={1.0}
          autoplay={docked}
          questions={QUESTIONS}
          answers={ANSWERS}
            answerBackdrop={<HeroBackdrop reduce={reduce} />}
          tagline="Building web applications with modern technologies and thoughtful engineering."
          ctaLabel="View Projects"
          ctaHref="#projects"
          secondaryCtaLabel="Know More"
          secondaryCtaHref="#about"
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
    </section>
  )
}
