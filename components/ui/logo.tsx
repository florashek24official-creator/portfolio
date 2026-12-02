import * as React from "react"
import { cn } from "@/lib/utils"

export interface LogoMarkProps extends React.SVGProps<SVGSVGElement> {
  /** Render with dark ink on light surfaces (e.g. light pendulum wipe face). */
  lightMode?: boolean
  /** Show the rounded square tile background behind the mark. Default true. */
  withTile?: boolean
}

/**
 * Geometric Ribbon `S.` Mark (Concept A)
 * Two 180°-symmetric 45°-chamfered ribbons forming an architectural `S`
 * paired with a baseline-aligned `#A3E635` terminal dot on a 64×64 grid.
 */
export function LogoMark({
  lightMode = false,
  withTile = true,
  className,
  ...props
}: LogoMarkProps) {
  const ribbonColor = lightMode ? "#080808" : "#F2F0EA"
  const dotColor = lightMode ? "#65A30D" : "#A3E635"

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("shrink-0", className)}
      {...props}
    >
      {withTile && (
        <rect
          x="1"
          y="1"
          width="62"
          height="62"
          rx="14"
          fill={lightMode ? "#F2F0EA" : "#080808"}
          stroke={
            lightMode ? "rgba(8, 8, 8, 0.22)" : "rgba(242, 240, 234, 0.16)"
          }
          strokeWidth="2"
        />
      )}
      {/* Upper geometric ribbon */}
      <path
        d="M43 14H19L12 21V29L19 36H21.5L29.5 28H20V22H35L43 14Z"
        fill={ribbonColor}
      />
      {/* Lower geometric ribbon (180° rotational symmetry) */}
      <path
        d="M11 50H35L42 43V35L35 28H32.5L24.5 36H34V42H19L11 50Z"
        fill={ribbonColor}
      />
      {/* Signature lime terminal dot */}
      <circle cx="49" cy="46" r="4.2" fill={dotColor} />
    </svg>
  )
}

export interface LogoProps extends React.HTMLAttributes<HTMLSpanElement> {
  lightMode?: boolean
  markClassName?: string
  wordmarkClassName?: string
}

export function Logo({
  lightMode = false,
  className,
  markClassName,
  wordmarkClassName,
  ...props
}: LogoProps) {
  return (
    <span
      className={cn("inline-flex items-center gap-3 select-none", className)}
      {...props}
    >
      <LogoMark lightMode={lightMode} className={cn("h-8 w-8", markClassName)} />
      <span
        className={cn(
          "font-mono text-xs font-medium tracking-[0.18em] uppercase",
          lightMode ? "text-[#080808]" : "text-[#F2F0EA]",
          wordmarkClassName
        )}
      >
        Shekinah<span className="text-[#A3E635]">.</span>
      </span>
    </span>
  )
}
