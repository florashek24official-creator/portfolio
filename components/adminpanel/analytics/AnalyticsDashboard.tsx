"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import dynamic from "next/dynamic";
import type { VisitorStats } from "@/types/visitor";
import type { ContactMessage } from "@/types/message";
import type { LucideIcon } from "lucide-react";
import {
  AreaChart, Area, PieChart, Pie, Cell, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import {
  Activity, Eye, Globe, TrendingUp, Monitor, Smartphone,
  Clock, MousePointerClick, RefreshCw, LogOut, Users,
  LayoutDashboard, Map as MapIcon, BarChart2, ChevronRight,
  Search, Mail, MailOpen, Trash2, Check,
} from "lucide-react";
import { logoutAdmin } from "@/app/adminpanel/actions";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
// ─── Types ────────────────────────────────────────────────────────────────────

interface Props {
  initialStats: VisitorStats | null;
}

type TabType = "overview" | "pages" | "geo" | "messages";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  sub?: string;
  iconBg: string;
  iconColor: string;
  live?: boolean;
  delay?: number;
}

interface GroupedLocation {
  country: string;
  region: string | null;
  lat: number;
  lon: number;
  count: number;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ name?: string | number; value?: string | number; color?: string }>;
  label?: string | number;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const ACCENT = "#d63031";
const ACCENT_DIM = "#b02020";
const ACCENT_GLOW = "rgba(214,48,49,0.12)";
const ACCENT_BORDER = "rgba(214,48,49,0.22)";

const RED_COLORS = ["#d63031", "#c0392b", "#992d22", "#7b241c"];
const BLUE_COLORS = ["#74b9ff", "#0984e3", "#2980b9", "#1a5276"];
const GREEN_COLORS = ["#55efc4", "#00b894", "#00cec9", "#6c5ce7"];

const TABS: TabType[] = ["overview", "pages", "geo", "messages"];

const TEXT_MUTED = "#71717a";
const TEXT_FAINT = "#3f3f46";
const BORDER_DIM = "rgba(255,255,255,0.06)";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatDuration(s: number): string {
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  const r = s % 60;
  return r > 0 ? `${m}m ${r}s` : `${m}m`;
}

function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}

function pal(arr: string[], i: number): string {
  return arr[i % arr.length] ?? arr[0] ?? ACCENT;
}

// ─── 3D Globe (dynamically imported — Three.js needs the browser) ─────────────
// VisitorGlobe lives in ./VisitorGlobe.tsx


interface VisitorGlobeProps {
  locations: GroupedLocation[];
}

const VisitorGlobe = dynamic<VisitorGlobeProps>(
  () => import("./VisitorMap"),
  {
    ssr: false,
    loading: () => (
      <div
        className="w-full h-full rounded-xl flex items-center justify-center"
        style={{ background: "rgba(255,255,255,0.02)", color: "#71717a", fontSize: 12 }}
      >
        Initialising globe…
      </div>
    ),
  }
);

// ─── Sub-components ───────────────────────────────────────────────────────────

function StatCard({ icon: Icon, label, value, sub, iconBg, iconColor, live = false, delay = 0 }: StatCardProps) {
  return (
    <div
      className="group rounded-2xl p-5 border transition-all duration-200 hover:-translate-y-0.5"
      style={{
        background: "#111114",
        borderColor: BORDER_DIM,
        animationDelay: `${delay}ms`,
        animation: "fadeup 0.45s ease both",
      }}
    >
      <div className="flex items-start gap-3">
        <div
          className="shrink-0 w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: iconBg }}
        >
          <Icon size={16} color={iconColor} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-2">
            <span className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: TEXT_MUTED }}>
              {label}
            </span>
            {live && (
              <span
                className="w-1.5 h-1.5 rounded-full bg-green-400"
                style={{ boxShadow: "0 0 6px #4ade80", animation: "livepulse 1.5s infinite" }}
              />
            )}
          </div>
          <div
            className="text-3xl font-black tracking-tight leading-none"
            style={{ color: "#f4f4f5", fontFamily: "'JetBrains Mono', monospace" }}
          >
            {value}
          </div>
          {sub && (
            <div className="mt-1 text-[10px]" style={{ color: TEXT_FAINT, fontFamily: "'JetBrains Mono', monospace" }}>
              {sub}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-2xl p-6 border transition-colors duration-200 ${className}`}
      style={{ background: "#111114", borderColor: BORDER_DIM }}
    >
      {children}
    </div>
  );
}

function CardTitle({ children, badge }: { children: React.ReactNode; badge?: string }) {
  return (
    <div className="flex items-center justify-between mb-5">
      <span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: TEXT_MUTED }}>
        {children}
      </span>
      {badge && (
        <span
          className="text-[10px] font-medium px-2 py-0.5 rounded-full border"
          style={{
            color: TEXT_MUTED,
            borderColor: BORDER_DIM,
            background: "rgba(255,255,255,0.03)",
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          {badge}
        </span>
      )}
    </div>
  );
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="rounded-xl px-3.5 py-2.5 text-xs border"
      style={{
        background: "#18181b",
        borderColor: "rgba(255,255,255,0.1)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.6)",
        fontFamily: "'JetBrains Mono', monospace",
        minWidth: 120,
      }}
    >
      {label !== undefined && (
        <p className="text-[10px] uppercase tracking-widest mb-1.5" style={{ color: TEXT_MUTED }}>
          {String(label)}
        </p>
      )}
      {payload.map((p, i) => (
        <div key={i} className="flex justify-between gap-3 mt-0.5">
          <span style={{ color: TEXT_MUTED }}>{p.name}</span>
          <strong style={{ color: "#f4f4f5" }}>{p.value}</strong>
        </div>
      ))}
    </div>
  );
}

function EmptyState({ icon: Icon, text = "No data yet" }: { icon?: LucideIcon; text?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-16 text-xs font-medium" style={{ color: TEXT_FAINT }}>
      {Icon && <Icon size={22} />}
      <span>{text}</span>
    </div>
  );
}

function BarRow({ label, count, max, color = ACCENT }: { label: string; count: number; max: number; color?: string }) {
  const pct = max > 0 ? Math.round((count / max) * 100) : 0;
  return (
    <div
      className="flex items-center gap-3 py-1.5 border-b last:border-b-0"
      style={{ borderColor: TEXT_FAINT + "40" }}
    >
      <span className="w-28 shrink-0 text-xs font-medium truncate" style={{ color: "#a1a1aa" }}>
        {label}
      </span>
      <div className="flex-1 h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.05)" }}>
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${pct}%`, background: color, opacity: 0.85 }}
        />
      </div>
      <span
        className="w-8 text-right text-xs font-semibold shrink-0"
        style={{ color: "#a1a1aa", fontFamily: "'JetBrains Mono', monospace" }}
      >
        {count}
      </span>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function AnalyticsDashboard({ initialStats }: Props) {
  const [stats, setStats] = useState<VisitorStats | null>(initialStats);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [messageSearch, setMessageSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [activeTab, setActiveTab] = useState<TabType>("overview");
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => { setMounted(true); }, []);

  const fetchStats = useCallback(async (silent = false): Promise<void> => {
    if (!silent) setLoading(true);
    try {
      const res = await fetch("/api/analytics/stats");
      if (res.ok) {
        setStats((await res.json()) as VisitorStats);
        setLastUpdated(new Date());
      }
    } finally {
      if (!silent) setLoading(false);
    }
  }, []);

  const fetchMessages = useCallback(async (silent = false): Promise<void> => {
    if (!silent) setMessagesLoading(true);
    try {
      const res = await fetch("/api/contact", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        if (Array.isArray(json.messages)) {
          setMessages(json.messages as ContactMessage[]);
        }
      }
    } finally {
      if (!silent) setMessagesLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!initialStats) void fetchStats();
    void fetchMessages();
    const iv = setInterval(() => {
      void fetchStats(true);
      void fetchMessages(true);
    }, 30_000);
    return () => clearInterval(iv);
  }, [fetchStats, fetchMessages, initialStats]);

  const toggleReadMessage = async (id: string, read: boolean) => {
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, read } : m)));
    try {
      const res = await fetch("/api/contact", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, read }),
      });
      if (!res.ok) throw new Error();
    } catch {
      setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, read: !read } : m)));
      toast.error("Failed to update message status");
    }
  };

  const deleteMessage = async (id: string) => {
    const prevMessages = messages;
    setMessages((prev) => prev.filter((m) => m.id !== id));
    try {
      const res = await fetch(`/api/contact?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error();
      toast.success("Message deleted");
    } catch {
      setMessages(prevMessages);
      toast.error("Failed to delete message");
    }
  };

  const unreadCount = useMemo(
    () => messages.filter((m) => !m.read).length,
    [messages]
  );

  const filteredMessages = useMemo(() => {
    const q = messageSearch.trim().toLowerCase();
    if (!q) return messages;
    return messages.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.message.toLowerCase().includes(q)
    );
  }, [messages, messageSearch]);

  const groupedLocations = useMemo<GroupedLocation[]>(() => {
    if (!stats?.locations) return [];
    const map = new Map<string, GroupedLocation>();
    stats.locations.forEach((loc) => {
      const key = `${loc.lat.toFixed(3)},${loc.lon.toFixed(3)}`;
      const e = map.get(key);
      if (e) { e.count++; }
      else map.set(key, { country: loc.country, region: loc.region, lat: loc.lat, lon: loc.lon, count: 1 });
    });
    return Array.from(map.values());
  }, [stats?.locations]);

  const handleSignOut = async (): Promise<void> => {
    try {
      await logoutAdmin();
      router.push("/");
      router.refresh();
    } catch (err: any) {
      toast.error(`Sign out error: ${err.message || err}`);
    }
  };

  const refMax = stats?.referrers[0]?.count ?? 1;
  const axisTick = { fontSize: 10, fill: TEXT_MUTED, fontFamily: "JetBrains Mono" };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');
        @keyframes fadeup {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes livepulse {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.35; }
        }
        @keyframes loadbar {
          0%   { width: 0%;  left: 0; }
          50%  { width: 55%; left: 22%; }
          100% { width: 0%;  left: 100%; }
        }
        @keyframes spin { to { transform: rotate(360deg); } }
        .spinning svg { animation: spin 0.8s linear infinite; }
        .fade-in { animation: fadeup 0.35s ease both; }

        /* Override Leaflet default popup/tooltip styles for dark theme */
        .leaflet-tooltip {
          background: #fff !important;
          border: 1px solid #e5e7eb !important;
          border-radius: 8px !important;
          padding: 6px 10px !important;
          box-shadow: 0 4px 20px rgba(0,0,0,0.35) !important;
          font-family: 'JetBrains Mono', monospace !important;
        }
        .leaflet-tooltip-top::before {
          border-top-color: #e5e7eb !important;
        }
        /* Dark map container */
        .leaflet-container {
          background: #0d1117 !important;
        }
      `}</style>

      <div
        className="min-h-screen overflow-x-hidden relative"
        style={{ background: "#0a0a0b", fontFamily: "'Outfit', sans-serif", color: "#f4f4f5" }}
      >
        {/* Accent glow */}
        <div
          className="fixed pointer-events-none z-0"
          style={{
            top: -120, right: -120,
            width: 480, height: 480,
            background: "radial-gradient(circle, rgba(214,48,49,0.07) 0%, transparent 65%)",
          }}
        />

        {/* Loading bar */}
        {loading && (
          <div
            className="fixed top-0 left-0 h-0.5 z-50"
            style={{ background: `linear-gradient(90deg, ${ACCENT}, #ff6b6b)`, animation: "loadbar 1.2s ease infinite" }}
          />
        )}
 
        <nav className="relative z-10 max-w-screen-xl mx-auto px-7 pt-6 flex justify-end">
          <button onClick={handleSignOut} className="flex items-center gap-2 text-sm text-red-500 hover:text-red-400 transition-colors bg-white/5 px-4 py-2 rounded-lg border border-red-500/20">
            <LogOut size={16} />
            Logout
          </button>
        </nav>
        {/* ── Body ── */}
        <main className="relative z-10 max-w-screen-xl mx-auto px-7 pt-9 pb-20 mt-30">

          {/* Heading */}
          <div className="mb-9" style={{ animation: "fadeup 0.5s ease both" }}>
           <h1 className="text-4xl font-extrabold text-white tracking-tight italic">
            VISITOR <span className="text-[#d63031]">ANALYTICS</span>
          </h1>
            <p
              className="mt-2 text-xs flex items-center gap-2"
              style={{ color: TEXT_MUTED, fontFamily: "'JetBrains Mono', monospace" }}
            >
              <span>Last updated: {mounted ? lastUpdated.toLocaleTimeString() : "—"}</span>
              <span className="w-1 h-1 rounded-full inline-block" style={{ background: TEXT_FAINT }} />
              <span>Refreshes every 30s</span>
            </p>
          </div>

          {/* ── Stat cards ── */}
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-7">
            <StatCard icon={Activity} label="Active Now" value={stats?.activeNow ?? 0} iconBg="rgba(74,222,128,0.12)" iconColor="#4ade80" live delay={0} />
            <StatCard icon={Eye} label="Today" value={formatNumber(stats?.today ?? 0)} iconBg="rgba(56,189,248,0.12)" iconColor="#38bdf8" delay={50} />
            <StatCard icon={TrendingUp} label="This Week" value={formatNumber(stats?.week ?? 0)} iconBg="rgba(129,140,248,0.12)" iconColor="#818cf8" delay={100} />
            <StatCard icon={Users} label="This Month" value={formatNumber(stats?.month ?? 0)} iconBg="rgba(251,146,60,0.12)" iconColor="#fb923c" delay={150} />
            <StatCard icon={Globe} label="Total Visitors" value={formatNumber(stats?.totalVisitors ?? 0)} iconBg={ACCENT_GLOW} iconColor={ACCENT} delay={200} />
            <StatCard icon={MousePointerClick} label="Page Views" value={formatNumber(stats?.totalPageViews ?? 0)} iconBg="rgba(232,121,249,0.12)" iconColor="#e879f9" delay={250} />
            <StatCard icon={Clock} label="Avg Duration" value={formatDuration(stats?.avgSessionDuration ?? 0)} iconBg="rgba(45,212,191,0.12)" iconColor="#2dd4bf" sub="per session" delay={300} />
            <StatCard
              icon={ChevronRight}
              label="Bounce Rate"
              value={`${stats?.bounceRate ?? 0}%`}
              sub="single-page"
              iconBg={(stats?.bounceRate ?? 0) > 60 ? ACCENT_GLOW : "rgba(45,212,191,0.12)"}
              iconColor={(stats?.bounceRate ?? 0) > 60 ? ACCENT : "#2dd4bf"}
              delay={350}
            />
          </div>

          {/* ── Tabs ── */}
          <div
            className="flex gap-0.5 p-1 rounded-xl border w-fit mb-6"
            style={{ background: "#111114", borderColor: BORDER_DIM }}
          >
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-[13px] font-medium transition-all duration-150 border border-transparent"
                style={
                  activeTab === tab
                    ? { background: ACCENT_GLOW, color: ACCENT, borderColor: ACCENT_BORDER, fontWeight: 600 }
                    : { color: TEXT_MUTED }
                }
              >
                {tab === "overview" && <BarChart2 size={13} />}
                {tab === "pages" && <MousePointerClick size={13} />}
                {tab === "geo" && <MapIcon size={13} />}
                {tab === "messages" && <Mail size={13} />}
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                {tab === "messages" && unreadCount > 0 && (
                  <span
                    className="ml-1 px-1.5 py-0.5 rounded-full text-[10px] font-bold leading-none"
                    style={{
                      background: ACCENT,
                      color: "#fff",
                      fontFamily: "'JetBrains Mono', monospace",
                    }}
                  >
                    {unreadCount}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* ══════════════ OVERVIEW ══════════════ */}
          {activeTab === "overview" && (
            <div className="fade-in space-y-3.5">
              <Card>
                <CardTitle badge="30 days">Daily Visitors & Page Views</CardTitle>
                {stats?.dailyGrowth?.length ? (
                  <ResponsiveContainer width="100%" height={210}>
                    <AreaChart data={stats.dailyGrowth} margin={{ top: 4, right: 8, left: -22, bottom: 0 }}>
                      <defs>
                        <linearGradient id="gV" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={ACCENT} stopOpacity={0.25} />
                          <stop offset="95%" stopColor={ACCENT} stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="gP" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#818cf8" stopOpacity={0.2} />
                          <stop offset="95%" stopColor="#818cf8" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                      <XAxis dataKey="date" tick={axisTick} tickLine={false} axisLine={false} />
                      <YAxis tick={axisTick} tickLine={false} axisLine={false} />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend wrapperStyle={{ fontSize: 11, color: TEXT_MUTED, paddingTop: 8 }} />
                      <Area type="monotone" dataKey="visitors" name="Visitors" stroke={ACCENT} strokeWidth={2} fill="url(#gV)" dot={false} />
                      <Area type="monotone" dataKey="pageViews" name="Page Views" stroke="#818cf8" strokeWidth={2} fill="url(#gP)" dot={false} />
                    </AreaChart>
                  </ResponsiveContainer>
                ) : <EmptyState icon={BarChart2} text="No data in the last 30 days" />}
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                <Card>
                  <CardTitle badge="24h">Hourly Trend</CardTitle>
                  {stats?.hourlyTrend?.length ? (
                    <ResponsiveContainer width="100%" height={180}>
                      <BarChart data={stats.hourlyTrend} margin={{ top: 0, right: 0, left: -28, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                        <XAxis dataKey="hour" tick={{ ...axisTick, fontSize: 9 }} tickLine={false} axisLine={false} />
                        <YAxis tick={{ ...axisTick, fontSize: 9 }} tickLine={false} axisLine={false} />
                        <Tooltip content={<CustomTooltip />} />
                        <Bar dataKey="count" name="Visits" fill={ACCENT} radius={[3, 3, 0, 0]} opacity={0.8} />
                      </BarChart>
                    </ResponsiveContainer>
                  ) : <EmptyState icon={Activity} />}
                </Card>

                <Card>
                  <CardTitle>Devices</CardTitle>
                  {stats?.devices?.length ? (
                    <>
                      <ResponsiveContainer width="100%" height={130}>
                        <PieChart>
                          <Pie data={stats.devices} dataKey="count" nameKey="device" cx="50%" cy="50%" outerRadius={58} innerRadius={34} paddingAngle={3}>
                            {stats.devices.map((_, i) => <Cell key={i} fill={pal(RED_COLORS, i)} />)}
                          </Pie>
                          <Tooltip content={<CustomTooltip />} />
                        </PieChart>
                      </ResponsiveContainer>
                      <div className="mt-3 space-y-0">
                        {stats.devices.map((d, i) => (
                          <div key={i} className="flex items-center gap-3 py-1.5 border-b last:border-b-0" style={{ borderColor: TEXT_FAINT + "40" }}>
                            <div className="flex items-center gap-1.5 w-28 shrink-0">
                              {d.device === "Mobile"
                                ? <Smartphone size={11} color={pal(RED_COLORS, i)} />
                                : <Monitor size={11} color={pal(RED_COLORS, i)} />}
                              <span className="text-xs font-medium truncate" style={{ color: "#a1a1aa" }}>{d.device}</span>
                            </div>
                            <div className="flex-1 h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.05)" }}>
                              <div className="h-full rounded-full transition-all duration-700" style={{ width: `${d.percentage}%`, background: pal(RED_COLORS, i), opacity: 0.85 }} />
                            </div>
                            <span className="text-xs font-semibold w-8 text-right shrink-0" style={{ color: "#a1a1aa", fontFamily: "'JetBrains Mono', monospace" }}>{d.percentage}%</span>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : <EmptyState icon={Monitor} />}
                </Card>

                <Card>
                  <CardTitle>Browsers</CardTitle>
                  {stats?.browsers?.length ? (
                    <>
                      <ResponsiveContainer width="100%" height={130}>
                        <PieChart>
                          <Pie data={stats.browsers} dataKey="count" nameKey="browser" cx="50%" cy="50%" outerRadius={58} innerRadius={34} paddingAngle={3}>
                            {stats.browsers.map((_, i) => <Cell key={i} fill={pal(BLUE_COLORS, i)} />)}
                          </Pie>
                          <Tooltip content={<CustomTooltip />} />
                        </PieChart>
                      </ResponsiveContainer>
                      <div className="mt-3">
                        {stats.browsers.map((b, i) => (
                          <BarRow key={i} label={b.browser} count={b.count} max={stats.browsers[0]?.count ?? 1} color={pal(BLUE_COLORS, i)} />
                        ))}
                      </div>
                    </>
                  ) : <EmptyState />}
                </Card>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <Card>
                  <CardTitle>Operating Systems</CardTitle>
                  {stats?.operatingSystems?.length ? (
                    stats.operatingSystems.map((os, i) => (
                      <BarRow key={i} label={os.os} count={os.count} max={stats.operatingSystems[0]?.count ?? 1} color={pal(GREEN_COLORS, i)} />
                    ))
                  ) : <EmptyState icon={Monitor} />}
                </Card>

                <Card>
                  <CardTitle badge="30 days">Top Referrers</CardTitle>
                  {stats?.referrers?.length ? (
                    stats.referrers.slice(0, 6).map((r, i) => (
                      <BarRow key={i} label={r.referrer.replace(/https?:\/\/(www\.)?/, "").slice(0, 30)} count={r.count} max={refMax} color={ACCENT} />
                    ))
                  ) : <EmptyState text="No referrer data yet" />}
                </Card>
              </div>
            </div>
          )}

          {/* ══════════════ PAGES ══════════════ */}
          {activeTab === "pages" && (
            <div className="fade-in space-y-3.5">
              <Card>
                <CardTitle badge="30 days">Top Pages</CardTitle>
                {stats?.topPages?.length ? (
                  <table className="w-full border-collapse">
                    <thead>
                      <tr>
                        {["Page", "Views", "Avg Duration"].map((h) => (
                          <th
                            key={h}
                            className="text-left text-[10px] font-bold uppercase tracking-widest pb-3 border-b"
                            style={{ color: TEXT_MUTED, borderColor: BORDER_DIM }}
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {stats.topPages.map((p, i) => (
                        <tr key={i} className="border-b last:border-b-0" style={{ borderColor: TEXT_FAINT + "40" }}>
                          <td className="py-2.5 text-sm font-medium pr-4" style={{ color: "#f4f4f5" }}>{p.pathname}</td>
                          <td className="py-2.5 text-sm font-bold" style={{ color: ACCENT, fontFamily: "'JetBrains Mono', monospace" }}>{p.views.toLocaleString()}</td>
                          <td className="py-2.5 text-sm" style={{ color: "#a1a1aa", fontFamily: "'JetBrains Mono', monospace" }}>{formatDuration(p.avgDuration)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : <EmptyState icon={MousePointerClick} text="No page view data yet" />}
              </Card>

              <Card>
                <CardTitle badge="7 days">Peak Hours</CardTitle>
                {stats?.peakHours?.length ? (
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={stats.peakHours} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                      <XAxis dataKey="hour" tickFormatter={(h: number) => `${h}:00`} tick={axisTick} tickLine={false} axisLine={false} />
                      <YAxis tick={axisTick} tickLine={false} axisLine={false} />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="count" name="Visits" fill={ACCENT} radius={[4, 4, 0, 0]} opacity={0.8} />
                    </BarChart>
                  </ResponsiveContainer>
                ) : <EmptyState />}
              </Card>
            </div>
          )}

          {/* ══════════════ GEO ══════════════ */}
          {activeTab === "geo" && (
            <div className="fade-in space-y-3.5">

              {/* ── Leaflet Map ── */}
              <Card className="p-0 overflow-hidden">
                {/* Header sits above the map */}
                <div className="px-6 pt-5 pb-3 flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: TEXT_MUTED }}>
                    Visitor Locations
                  </span>
                  <div className="flex items-center gap-2">
                    <span
                      className="text-[10px] font-medium px-2 py-0.5 rounded-full border"
                      style={{ color: TEXT_MUTED, borderColor: BORDER_DIM, background: "rgba(255,255,255,0.03)", fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      {groupedLocations.length} spots
                    </span>
                    {/* Legend dots */}
                    <div className="flex items-center gap-1.5 text-[10px]" style={{ color: TEXT_MUTED, fontFamily: "'JetBrains Mono', monospace" }}>
                      <span
                        className="inline-block w-2.5 h-2.5 rounded-full"
                        style={{ background: ACCENT, boxShadow: `0 0 6px ${ACCENT}` }}
                      />
                      <span>= visitor cluster</span>
                    </div>
                  </div>
                </div>

                {groupedLocations.length > 0 ? (
                  <div style={{ height: 520 }}>
                    <VisitorGlobe locations={groupedLocations} />
                  </div>
                ) : (
                  <div className="px-6 pb-6">
                    <EmptyState icon={Globe} text="No location data yet" />
                  </div>
                )}
              </Card>

              {/* Countries + Regions side by side */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <Card>
                  <CardTitle badge="30 days">Top Countries</CardTitle>
                  {stats?.topCountries?.length ? (
                    stats.topCountries.map((c, i) => (
                      <div key={i} className="flex items-center gap-3 py-2 border-b last:border-b-0" style={{ borderColor: TEXT_FAINT + "40" }}>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-semibold truncate" style={{ color: "#f4f4f5" }}>{c.country}</div>
                          <div className="text-[10px] mt-0.5" style={{ color: TEXT_MUTED, fontFamily: "'JetBrains Mono', monospace" }}>{c.percentage}% of total</div>
                        </div>
                        <div className="flex-1 h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.05)" }}>
                          <div className="h-full rounded-full transition-all duration-700" style={{ width: `${c.percentage}%`, background: ACCENT, opacity: 0.85 }} />
                        </div>
                        <span className="text-sm font-bold shrink-0" style={{ color: ACCENT, fontFamily: "'JetBrains Mono', monospace" }}>{c.visitors}</span>
                      </div>
                    ))
                  ) : <EmptyState icon={Globe} text="No location data yet" />}
                </Card>

                <Card>
                  <CardTitle badge="30 days">Top Regions</CardTitle>
                  {stats?.topRegions?.length ? (
                    stats.topRegions.map((r, i) => (
                      <div key={i} className="flex items-center gap-3 py-2 border-b last:border-b-0" style={{ borderColor: TEXT_FAINT + "40" }}>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-semibold truncate" style={{ color: "#f4f4f5" }}>{r.region}</div>
                          <div className="text-[10px] mt-0.5" style={{ color: TEXT_MUTED, fontFamily: "'JetBrains Mono', monospace" }}>{r.percentage}%</div>
                        </div>
                        <div className="flex-1 h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.05)" }}>
                          <div className="h-full rounded-full transition-all duration-700" style={{ width: `${r.percentage}%`, background: "#818cf8", opacity: 0.85 }} />
                        </div>
                        <span className="text-sm font-bold shrink-0" style={{ color: "#818cf8", fontFamily: "'JetBrains Mono', monospace" }}>{r.visitors}</span>
                      </div>
                    ))
                  ) : <EmptyState />}
                </Card>
              </div>

              {/* Location tag cloud */}
              {groupedLocations.length > 0 && (
                <Card>
                  <CardTitle badge={`${groupedLocations.length} spots`}>All Locations</CardTitle>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {[...groupedLocations]
                      .sort((a, b) => b.count - a.count)
                      .slice(0, 48)
                      .map((loc, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-full text-[11px] font-medium border"
                          style={{
                            background: "rgba(214,48,49,0.06)",
                            borderColor: "rgba(214,48,49,0.16)",
                            color: "#a1a1aa",
                            fontFamily: "'JetBrains Mono', monospace",
                          }}
                        >
                          {loc.region ? `${loc.region}, ` : ""}{loc.country}
                          {loc.count > 1 && <span style={{ color: TEXT_MUTED, marginLeft: 3 }}>×{loc.count}</span>}
                        </span>
                      ))}
                  </div>
                </Card>
              )}
            </div>
          )}

          {/* ══════════════ MESSAGES ══════════════ */}
          {activeTab === "messages" && (
            <div className="fade-in space-y-4">
              <Card>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: TEXT_MUTED }}>
                      Inbox Letters
                    </span>
                    <span
                      className="text-[10px] font-medium px-2 py-0.5 rounded-full border"
                      style={{
                        color: TEXT_MUTED,
                        borderColor: BORDER_DIM,
                        background: "rgba(255,255,255,0.03)",
                        fontFamily: "'JetBrains Mono', monospace",
                      }}
                    >
                      {messages.length} total · {unreadCount} unread
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="relative flex-1 sm:w-64">
                      <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: TEXT_MUTED }} />
                      <input
                        type="text"
                        value={messageSearch}
                        onChange={(e) => setMessageSearch(e.target.value)}
                        placeholder="Search name, email, message…"
                        className="w-full pl-8 pr-3 py-1.5 rounded-lg text-xs border bg-transparent focus:outline-none"
                        style={{
                          borderColor: BORDER_DIM,
                          color: "#f4f4f5",
                          fontFamily: "'JetBrains Mono', monospace",
                        }}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => void fetchMessages()}
                      disabled={messagesLoading}
                      className={`p-2 rounded-lg border transition-colors hover:bg-white/5 ${messagesLoading ? "spinning" : ""}`}
                      style={{ borderColor: BORDER_DIM, color: TEXT_MUTED }}
                      title="Refresh messages"
                    >
                      <RefreshCw size={14} />
                    </button>
                  </div>
                </div>

                {filteredMessages.length === 0 ? (
                  <EmptyState
                    icon={Mail}
                    text={messages.length === 0 ? "No letters received yet" : "No messages match your search"}
                  />
                ) : (
                  <div className="space-y-3">
                    {filteredMessages.map((msg) => (
                      <div
                        key={msg.id}
                        className="rounded-xl p-4 border transition-colors"
                        style={{
                          background: msg.read ? "rgba(255,255,255,0.015)" : "rgba(214,48,49,0.05)",
                          borderColor: msg.read ? BORDER_DIM : ACCENT_BORDER,
                        }}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                          <div className="flex items-center gap-2.5 min-w-0">
                            {!msg.read && (
                              <span
                                className="w-2 h-2 rounded-full shrink-0"
                                style={{ background: ACCENT, boxShadow: `0 0 8px ${ACCENT}` }}
                              />
                            )}
                            <span className="font-semibold text-sm text-white truncate">
                              {msg.name}
                            </span>
                            <a
                              href={`mailto:${msg.email}`}
                              className="text-xs truncate hover:underline"
                              style={{ color: TEXT_MUTED, fontFamily: "'JetBrains Mono', monospace" }}
                            >
                              {msg.email}
                            </a>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <span
                              className="text-[11px]"
                              style={{ color: TEXT_MUTED, fontFamily: "'JetBrains Mono', monospace" }}
                            >
                              {mounted && msg.createdAt
                                ? new Date(msg.createdAt).toLocaleString()
                                : "—"}
                            </span>
                            <button
                              type="button"
                              onClick={() => void toggleReadMessage(msg.id, !msg.read)}
                              className="p-1.5 rounded-lg border hover:bg-white/5 transition-colors"
                              style={{ borderColor: BORDER_DIM, color: msg.read ? TEXT_MUTED : ACCENT }}
                              title={msg.read ? "Mark as unread" : "Mark as read"}
                            >
                              {msg.read ? <MailOpen size={13} /> : <Check size={13} />}
                            </button>
                            <button
                              type="button"
                              onClick={() => void deleteMessage(msg.id)}
                              className="p-1.5 rounded-lg border hover:bg-red-500/10 hover:text-red-400 transition-colors"
                              style={{ borderColor: BORDER_DIM, color: TEXT_MUTED }}
                              title="Delete message"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </div>

                        <p className="text-sm leading-relaxed whitespace-pre-wrap text-zinc-200">
                          {msg.message}
                        </p>

                        {msg.ip && (
                          <div
                            className="mt-3 pt-2.5 border-t text-[10px]"
                            style={{
                              borderColor: BORDER_DIM,
                              color: TEXT_FAINT,
                              fontFamily: "'JetBrains Mono', monospace",
                            }}
                          >
                            IP: {msg.ip}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            </div>
          )}

        </main>
      </div>
    </>
  );
}