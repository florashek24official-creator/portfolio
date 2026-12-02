import { ImageResponse } from "next/og"
import { siteConfig } from "@/lib/constants"

export const alt = `${siteConfig.name} — ${siteConfig.title}`
export const size = {
  width: 1200,
  height: 630,
}

export const contentType = "image/png"

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#080808",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          fontFamily: "sans-serif",
          color: "#F2F0EA",
          padding: "72px 84px",
          border: "1px solid rgba(242, 240, 234, 0.1)",
        }}
      >
        {/* Top Row: Geometric Ribbon S. Mark + Location */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <svg
              width="72"
              height="72"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="1"
                y="1"
                width="62"
                height="62"
                rx="14"
                fill="#101010"
                stroke="rgba(242, 240, 234, 0.22)"
                strokeWidth="2"
              />
              <path
                d="M43 14H19L12 21V29L19 36H21.5L29.5 28H20V22H35L43 14Z"
                fill="#F2F0EA"
              />
              <path
                d="M11 50H35L42 43V35L35 28H32.5L24.5 36H34V42H19L11 50Z"
                fill="#F2F0EA"
              />
              <circle cx="49" cy="46" r="4.2" fill="#A3E635" />
            </svg>
            <div
              style={{
                display: "flex",
                fontSize: "24px",
                fontWeight: 700,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
              }}
            >
              <span>SHEKINAH</span>
              <span style={{ color: "#A3E635" }}>.</span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "10px 22px",
              borderRadius: "9999px",
              border: "1px solid rgba(163, 230, 53, 0.35)",
              background: "rgba(163, 230, 53, 0.08)",
              color: "#A3E635",
              fontSize: "18px",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            {siteConfig.location}
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "74px",
              fontWeight: 900,
              letterSpacing: "-0.03em",
              lineHeight: 1.02,
              textTransform: "uppercase",
            }}
          >
            {siteConfig.name}
          </div>
          <div
            style={{
              fontSize: "30px",
              color: "rgba(242, 240, 234, 0.68)",
              maxWidth: "880px",
              lineHeight: 1.4,
            }}
          >
            {siteConfig.tagline}
          </div>
        </div>

        {/* Bottom Stack Pills */}
        <div style={{ display: "flex", gap: "14px" }}>
          {["React", "Next.js", "Node.js", "TypeScript", "MongoDB", "SQL"].map(
            (tag) => (
              <div
                key={tag}
                style={{
                  padding: "10px 22px",
                  background: "#121212",
                  border: "1px solid rgba(242, 240, 234, 0.14)",
                  borderRadius: "9999px",
                  fontSize: "18px",
                  color: "#F2F0EA",
                }}
              >
                {tag}
              </div>
            )
          )}
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
