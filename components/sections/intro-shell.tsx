"use client"

import {
  createContext,
  useContext,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react"
import { LayoutGroup } from "motion/react"

export type HeroFace = "dark" | "light"

interface IntroContextValue {
  docked: boolean
  markTyped: () => void
  reduce: boolean
  heroFace: HeroFace
  setHeroFace: (face: HeroFace) => void
}

const IntroContext = createContext<IntroContextValue>({
  docked: true,
  markTyped: () => {},
  reduce: false,
  heroFace: "dark",
  setHeroFace: () => {},
})

export function useIntro() {
  return useContext(IntroContext)
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia("(prefers-reduced-motion: reduce)")
      mql.addEventListener("change", onChange)
      return () => mql.removeEventListener("change", onChange)
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  )
}

export function IntroShell({ children }: { children: ReactNode }) {
  const [typed, setTyped] = useState(false)
  const [heroFace, setHeroFace] = useState<HeroFace>("dark")
  const reduce = usePrefersReducedMotion()
  const docked = typed || reduce

  return (
    <IntroContext.Provider
      value={{
        docked,
        markTyped: () => setTyped(true),
        reduce,
        heroFace,
        setHeroFace,
      }}
    >
      <LayoutGroup>{children}</LayoutGroup>
    </IntroContext.Provider>
  )
}
