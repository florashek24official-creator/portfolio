import type { ComponentType, SVGProps } from "react"
import {
  Cloud,
  Code2,
  Database,
  GitBranch,
  Globe,
  Layers,
  Plug,
  Rocket,
  Server,
  ShieldCheck,
  Terminal,
  Webhook,
} from "lucide-react"

type IconProps = SVGProps<SVGSVGElement>

function MongoIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12.37 2.02c-.2-.24-.54-.24-.74 0C9.4 4.74 6.5 8.64 6.5 13.02c0 3.74 2.18 6.42 4.75 7.45l.25 1.53h1l.25-1.53c2.57-1.03 4.75-3.71 4.75-7.45 0-4.38-2.9-8.28-5.13-11zm-.37 16.5V6.6c1.56 2.15 3.1 4.75 3.1 7.42 0 2.26-1.2 3.85-3.1 4.5z" />
    </svg>
  )
}

function ExpressIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M3 16.5V7.5h5.5M3 12h4.5M3 16.5h5.5" />
      <path d="M12.5 8.5l8 8M20.5 8.5l-8 8" />
    </svg>
  )
}

function ReactIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
      {...props}
    >
      <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
    </svg>
  )
}

function NodeIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 2.5l8.2 4.75v9.5L12 21.5l-8.2-4.75v-9.5L12 2.5z" />
      <path d="M9.5 14.2c0 1 .9 1.6 2.5 1.6s2.5-.6 2.5-1.6c0-.9-.7-1.4-2.5-1.7-1.8-.3-2.5-.8-2.5-1.7 0-1 .9-1.6 2.5-1.6s2.3.5 2.4 1.4" />
    </svg>
  )
}

function NextjsIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <circle cx="12" cy="12" r="9.5" />
      <path d="M9 15.5v-7l8.5 10.5" />
      <path d="M15 8.5v4.5" />
    </svg>
  )
}

function TypeScriptIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M7.5 11.5h5M10 11.5v6" />
      <path d="M14.5 16.5c.4.6 1.1 1 2 1 1 0 1.7-.5 1.7-1.3 0-.8-.6-1.2-1.7-1.5-1-.3-1.6-.7-1.6-1.5 0-.8.7-1.4 1.6-1.4.8 0 1.4.3 1.7.8" />
    </svg>
  )
}

function TailwindIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12z" />
    </svg>
  )
}

function ReduxIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      aria-hidden="true"
      {...props}
    >
      <circle cx="15.5" cy="14" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="8.5" cy="14" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="12" cy="7.5" r="1.4" fill="currentColor" stroke="none" />
      <path d="M12 7.5c3.8-.3 7 2 7 5.5 0 2.5-1.8 4.6-4.5 5.2" />
      <path d="M15.5 14c-1.5 3.4-5 5-8 3.5-2.2-1.1-3.1-3.7-2.4-6.3" />
      <path d="M8.5 14C7.2 10.6 8.6 6.8 12 5.4c2.3-1 4.9-.2 6.5 1.7" />
    </svg>
  )
}

function ViteIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M21 4.5L12 20.5 3 4.5l9 2.2 9-2.2z" />
      <path d="M13.5 5.5L10.5 12h3l-1.5 5" strokeLinecap="round" />
    </svg>
  )
}

function PhpIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <ellipse cx="12" cy="12" rx="10" ry="6" />
      <path d="M6.5 14v-4h1.6a1.1 1.1 0 0 1 0 2.2H6.5" />
      <path d="M11 10v4M11 12h2v2" />
      <path d="M15.5 14v-4h1.6a1.1 1.1 0 0 1 0 2.2h-1.6" />
    </svg>
  )
}

function PythonIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 3c-3 0-3.5 1.3-3.5 2.8V8h4v1H6.8C4.8 9 3.5 10.4 3.5 12.5S4.8 16 6.8 16H8v-2c0-1.5 1.2-2.5 2.8-2.5h4.4c1.2 0 2.3-1 2.3-2.3V5.8C17.5 4.3 16 3 12 3z" />
      <path d="M12 21c3 0 3.5-1.3 3.5-2.8V16h-4v-1h5.7c2 0 3.3-1.4 3.3-3.5S19.2 8 17.2 8H16v2c0 1.5-1.2 2.5-2.8 2.5H8.8c-1.2 0-2.3 1-2.3 2.3v3.4C6.5 19.7 8 21 12 21z" />
      <circle cx="10.2" cy="5.5" r="0.7" fill="currentColor" stroke="none" />
      <circle cx="13.8" cy="18.5" r="0.7" fill="currentColor" stroke="none" />
    </svg>
  )
}

function DjangoIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M11 4v12.5c0 1.8-1 2.8-2.8 2.8-1.5 0-2.4-.7-2.4-2 0-1.4 1-2.2 2.6-2.2.9 0 1.8.2 2.6.6" />
      <path d="M15.5 9.5v6.5c0 2-.8 3.5-2.7 4.5" />
      <circle cx="15.5" cy="6" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function FlaskIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M9 3h6M10 3v5.5L5.2 17.6A2 2 0 0 0 7 20.5h10a2 2 0 0 0 1.8-2.9L14 8.5V3" />
      <path d="M7.5 14.5h9" />
    </svg>
  )
}

function MySqlIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <ellipse cx="12" cy="6" rx="7.5" ry="2.8" />
      <path d="M4.5 6v6c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V6" />
      <path d="M4.5 12v6c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-6" />
    </svg>
  )
}

function AwsIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M7 13a4 4 0 0 1 .4-7.98A5.5 5.5 0 0 1 18 7a3.5 3.5 0 0 1 .5 6.96" />
      <path d="M4.5 17.5c4.5 2.8 10.5 2.8 15 0" />
      <path d="M17.5 16.2l2.3 1.1-.8 2.4" />
    </svg>
  )
}

function VercelIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 4L21.5 20H2.5L12 4z" />
    </svg>
  )
}

const TECH_ICON_MAP: Record<string, ComponentType<IconProps>> = {
  MongoDB: MongoIcon,
  "Express.js": ExpressIcon,
  React: ReactIcon,
  "Node.js": NodeIcon,
  "Next.js": NextjsIcon,
  TypeScript: TypeScriptIcon,
  "Tailwind CSS": TailwindIcon,
  Redux: ReduxIcon,
  Vite: ViteIcon,
  PHP: PhpIcon,
  "REST APIs": Webhook,
  Python: PythonIcon,
  Django: DjangoIcon,
  Flask: FlaskIcon,
  MySQL: MySqlIcon,
  SQL: Database,
  AWS: AwsIcon,
  Vercel: VercelIcon,
  Git: GitBranch,
  Deployment: Rocket,
  "Payment Gateways": ShieldCheck,
  "API Integration": Plug,
  "AWS S3": AwsIcon,
}

const GROUP_ICON_MAP: Record<string, ComponentType<IconProps>> = {
  "MERN Stack": Layers,
  Frontend: Code2,
  Backend: Server,
  Database: Database,
  "Cloud & Deployment": Cloud,
  Integrations: Globe,
}

export function TechLogo({
  name,
  className = "h-3.5 w-3.5",
}: {
  name: string
  className?: string
}) {
  const Icon = TECH_ICON_MAP[name] ?? Terminal
  return <Icon className={className} aria-hidden="true" />
}

export function GroupLogo({
  name,
  className = "h-3.5 w-3.5",
}: {
  name: string
  className?: string
}) {
  const Icon = GROUP_ICON_MAP[name] ?? Terminal
  return <Icon className={className} aria-hidden="true" />
}
