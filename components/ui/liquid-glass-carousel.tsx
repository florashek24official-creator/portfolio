"use client";

import {
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface LiquidGlassCarouselItem {
  src: string;
  title: string;
  description?: string;
  stack?: string[];
  href?: string;
  liveUrl?: string;
  /** Kept for API compatibility */
  aspect?: number;
}

export interface LiquidGlassCarouselProps {
  items?: LiquidGlassCarouselItem[];
  panelHeight?: number;
  gap?: number;
  background?: string;
  lensColor?: string;
  captureVerticalWheel?: boolean;
  entry?: boolean;
  className?: string;
  style?: CSSProperties;
  onActiveChange?: (index: number) => void;
  onFocusChange?: (focused: boolean) => void;
}

const photo = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=900&h=1200&q=85&auto=format&fit=crop`;

export const liquidGlassCarouselDefaultItems: LiquidGlassCarouselItem[] = [
  {
    title: "Project One",
    description: "Interactive web experience with custom 3D visuals and motion.",
    stack: ["Next.js", "TypeScript", "GSAP"],
    src: photo("1600585154340-be6161a56a0c"),
  },
  {
    title: "Project Two",
    description: "Full-stack analytics dashboard and operational workflow suite.",
    stack: ["React", "TypeScript", "MySQL"],
    src: photo("1518770660439-4636190af475"),
  },
  {
    title: "Project Three",
    description: "Responsive digital experience crafted with smooth animations.",
    stack: ["Next.js", "Framer Motion", "Tailwind"],
    src: photo("1507238691740-187a5b1d37b8"),
  },
];

function isVideoSrc(src: string) {
  return /\.(mp4|webm|ogg)(\?.*)?$/i.test(src);
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function mod(n: number, m: number) {
  return ((n % m) + m) % m;
}

const WINDOW_SLOTS = [-3, -2, -1, 0, 1, 2, 3] as const;
const DRAG_CLICK_SLOP = 7;

function MediaPreview({
  src,
  title,
  className,
}: {
  src: string;
  title: string;
  className?: string;
}) {
  if (isVideoSrc(src)) {
    return (
      <video
        src={src}
        muted
        loop
        playsInline
        autoPlay
        preload="metadata"
        aria-label={title}
        className={cn("h-full w-full object-cover select-none", className)}
      />
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={title}
      draggable={false}
      className={cn("h-full w-full object-cover select-none", className)}
    />
  );
}

export function LiquidGlassCarousel({
  items = liquidGlassCarouselDefaultItems,
  lensColor = "#b8ff35",
  captureVerticalWheel = false,
  className,
  style,
  onActiveChange,
  onFocusChange,
}: LiquidGlassCarouselProps) {
  const N = items.length;
  const stageRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<Map<number, HTMLDivElement>>(new Map());
  const glowRefs = useRef<Map<number, HTMLDivElement>>(new Map());
  const mediaWrapRefs = useRef<Map<number, HTMLDivElement>>(new Map());
  const infoRefs = useRef<Map<number, HTMLDivElement>>(new Map());
  const badgeRefs = useRef<Map<number, HTMLElement>>(new Map());

  const [baseIndex, setBaseIndex] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [focusedItem, setFocusedItem] = useState<LiquidGlassCarouselItem | null>(
    null,
  );

  const posRef = useRef(0);
  const targetRef = useRef(0);
  const velRef = useRef(0);
  const draggingRef = useRef(false);
  const dragPointerIdRef = useRef<number | null>(null);
  const dragLastXRef = useRef(0);
  const dragDistRef = useRef(0);
  const dragLastTRef = useRef(0);
  const suppressClickRef = useRef(false);
  const lastActiveRef = useRef(0);
  const baseIndexRef = useRef(0);

  const onActiveChangeRef = useRef(onActiveChange);
  const onFocusChangeRef = useRef(onFocusChange);
  onActiveChangeRef.current = onActiveChange;
  onFocusChangeRef.current = onFocusChange;

  const labelId = useId();
  const liveId = useId();

  const openFocus = useCallback((item: LiquidGlassCarouselItem) => {
    setFocusedItem(item);
    onFocusChangeRef.current?.(true);
  }, []);

  const closeFocus = useCallback(() => {
    setFocusedItem(null);
    onFocusChangeRef.current?.(false);
  }, []);

  const applyTransforms = useCallback(() => {
    const stage = stageRef.current;
    if (!stage || N === 0) return;

    const W = stage.clientWidth || 1200;
    // Responsive horizontal spacing so 5 cards span cleanly across desktop viewports
    const stepX =
      W >= 1440
        ? 305
        : W >= 1200
          ? 265
          : W >= 900
            ? 220
            : W >= 640
              ? 185
              : 150;
    const outerTighten = W >= 1200 ? 38 : 28;

    const pos = posRef.current;
    slotRefs.current.forEach((el, vIdx) => {
      const d = vIdx - pos;
      const absD = Math.abs(d);
      const sign = Math.sign(d);

      // Horizontal curve: wide berth around center card, tighter between ±1 and ±2
      const extraOuter = Math.max(0, absD - 1);
      const tx = d * stepX - sign * extraOuter * outerTighten;
      // Gentle downward arch on outer cards
      const ty = Math.pow(absD, 1.55) * (W >= 768 ? 14 : 9);
      // Depth & 3D convex fan angle (outer edges recede away from viewer)
      const tz = -absD * (W >= 1024 ? 135 : 95);
      const rotY = Math.max(-48, Math.min(48, d * (W >= 1024 ? 19 : 16)));
      const scale = Math.max(0.62, 1 - absD * 0.095);
      const opacity =
        absD <= 2.15 ? 1 : Math.max(0, 1 - (absD - 2.15) / 0.65);
      const zIndex = Math.round(100 - absD * 20);

      el.style.transform = `translate3d(-50%, -50%, 0) translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(zIndex);
      el.style.pointerEvents = absD > 2.4 ? "none" : "auto";

      // Centerness (1 at center, 0 on side cards)
      const centerness = Math.max(0, Math.min(1, 1 - absD * 1.35));
      const outerRim =
        absD > 1.25 && absD < 2.5
          ? Math.sin(((absD - 1.25) / 1.25) * Math.PI) * 0.55
          : 0;

      const glowEl = glowRefs.current.get(vIdx);
      if (glowEl) {
        const borderAlpha = (0.14 + centerness * 0.68 + outerRim * 0.42).toFixed(
          3,
        );
        const shadowAlpha = (centerness * 0.34 + outerRim * 0.2).toFixed(3);
        glowEl.style.borderColor =
          centerness > 0.08 || outerRim > 0.08
            ? `rgba(184, 255, 53, ${borderAlpha})`
            : "rgba(240, 236, 227, 0.14)";
        glowEl.style.boxShadow = `0 24px 60px -15px rgba(0,0,0,0.85), 0 0 48px -8px rgba(184, 255, 53, ${shadowAlpha})`;
      }

      const mediaEl = mediaWrapRefs.current.get(vIdx);
      if (mediaEl) {
        const padPx = centerness * 14;
        const bottomInsetPct = centerness * 43;
        const radiusPx = 24 - centerness * 8;
        mediaEl.style.top = `${padPx.toFixed(1)}px`;
        mediaEl.style.left = `${padPx.toFixed(1)}px`;
        mediaEl.style.right = `${padPx.toFixed(1)}px`;
        mediaEl.style.bottom = `${bottomInsetPct.toFixed(2)}%`;
        mediaEl.style.borderRadius = `${radiusPx.toFixed(1)}px`;
      }

      const infoEl = infoRefs.current.get(vIdx);
      if (infoEl) {
        const infoOpacity = Math.max(0, (centerness - 0.35) / 0.65);
        infoEl.style.opacity = infoOpacity.toFixed(3);
        infoEl.style.transform = `translateY(${((1 - infoOpacity) * 10).toFixed(1)}px)`;
        infoEl.style.pointerEvents = infoOpacity > 0.8 ? "auto" : "none";
      }

      const badgeEl = badgeRefs.current.get(vIdx);
      if (badgeEl) {
        const badgeOpacity = Math.max(0, (centerness - 0.45) / 0.55);
        badgeEl.style.opacity = badgeOpacity.toFixed(3);
        badgeEl.style.transform = `scale(${(0.75 + badgeOpacity * 0.25).toFixed(3)})`;
        badgeEl.style.pointerEvents = badgeOpacity > 0.85 ? "auto" : "none";
      }
    });
  }, [N]);

  useEffect(() => {
    if (N === 0) return;
    let raf = 0;
    let running = true;

    const tick = () => {
      if (!running) return;

      if (!draggingRef.current) {
        if (Math.abs(velRef.current) > 0.001) {
          targetRef.current += velRef.current;
          velRef.current *= 0.86;
          if (Math.abs(velRef.current) <= 0.004) {
            velRef.current = 0;
            targetRef.current = Math.round(targetRef.current);
          }
        } else {
          targetRef.current = Math.round(targetRef.current);
        }
      }

      const ease = draggingRef.current ? 0.28 : 0.11;
      posRef.current += (targetRef.current - posRef.current) * ease;
      if (
        !draggingRef.current &&
        Math.abs(targetRef.current - posRef.current) < 0.0006
      ) {
        posRef.current = targetRef.current;
      }

      const rounded = Math.round(posRef.current);
      if (rounded !== baseIndexRef.current) {
        baseIndexRef.current = rounded;
        setBaseIndex(rounded);
      }

      const normActive = mod(rounded, N);
      if (normActive !== lastActiveRef.current) {
        lastActiveRef.current = normActive;
        setActiveIndex(normActive);
        onActiveChangeRef.current?.(normActive);
      }

      applyTransforms();
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    const onResize = () => applyTransforms();
    window.addEventListener("resize", onResize);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [N, applyTransforms]);

  useEffect(() => {
    applyTransforms();
  }, [baseIndex, applyTransforms]);

  useEffect(() => {
    if (!focusedItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeFocus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [focusedItem, closeFocus]);

  const step = useCallback((dir: number) => {
    velRef.current = 0;
    targetRef.current = Math.round(targetRef.current) + dir;
  }, []);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (focusedItem) return;
    if (e.button !== 0 && e.pointerType === "mouse") return;
    // Ignore pointer down directly on interactive links/buttons
    if ((e.target as HTMLElement).closest("a, button")) return;

    draggingRef.current = true;
    suppressClickRef.current = false;
    dragPointerIdRef.current = e.pointerId;
    dragLastXRef.current = e.clientX;
    dragDistRef.current = 0;
    dragLastTRef.current = performance.now();
    velRef.current = 0;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || e.pointerId !== dragPointerIdRef.current) return;
    const dx = e.clientX - dragLastXRef.current;
    dragLastXRef.current = e.clientX;
    dragDistRef.current += Math.abs(dx);
    const width = stageRef.current?.clientWidth || 1200;
    const cardSpan = width >= 1024 ? 320 : 220;
    const deltaSlots = -dx / cardSpan;
    targetRef.current += deltaSlots;
    velRef.current = velRef.current * 0.55 + deltaSlots * 0.45;
    dragLastTRef.current = performance.now();
  };

  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || e.pointerId !== dragPointerIdRef.current) return;
    draggingRef.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
    dragPointerIdRef.current = null;
    if (performance.now() - dragLastTRef.current > 90) {
      velRef.current = 0;
    }
    if (Math.abs(velRef.current) < 0.015) {
      velRef.current = 0;
      targetRef.current = Math.round(targetRef.current);
    }
    suppressClickRef.current = dragDistRef.current > DRAG_CLICK_SLOP;
  };

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const onWheel = (e: WheelEvent) => {
      const isHorizontal =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey;
      if (!captureVerticalWheel && !isHorizontal) return;
      e.preventDefault();
      const raw = isHorizontal ? e.deltaX || e.deltaY : e.deltaY || e.deltaX;
      velRef.current = 0;
      targetRef.current += raw * 0.0028;
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, [captureVerticalWheel]);

  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    } else if (event.key === "Escape" && focusedItem) {
      event.preventDefault();
      closeFocus();
    }
  };

  if (N === 0) return null;
  const current = items[activeIndex] ?? items[0];

  return (
    <div
      className={cn(
        "relative flex w-full flex-col items-center select-none outline-none",
        className,
      )}
      style={style}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-labelledby={labelId}
      onKeyDown={onKeyDown}
    >
      <p id={labelId} className="sr-only">
        Featured projects 3D carousel
      </p>
      <p id={liveId} className="sr-only" aria-live="polite">
        {current?.title ?? ""}, {pad(activeIndex + 1)} of {pad(N)}
      </p>

      {/* 3D Perspective Fan Stage */}
      <div
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="relative h-[430px] w-full cursor-grab overflow-visible active:cursor-grabbing sm:h-[490px] lg:h-[540px]"
        style={{
          perspective: "1500px",
          touchAction: "pan-y",
        }}
      >
        {/* Ambient center green radial aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[360px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-[90px]"
          style={{ background: lensColor }}
        />

        <div
          className="relative h-full w-full"
          style={{ transformStyle: "preserve-3d" }}
        >
          {WINDOW_SLOTS.map((slotOffset) => {
            const vIdx = baseIndex + slotOffset;
            const itemIdx = mod(vIdx, N);
            const item = items[itemIdx]!;
            const chips = item.stack?.slice(0, 3) ?? [];

            return (
              <div
                key={vIdx}
                ref={(node) => {
                  if (node) slotRefs.current.set(vIdx, node);
                  else slotRefs.current.delete(vIdx);
                }}
                onClick={() => {
                  if (suppressClickRef.current) {
                    suppressClickRef.current = false;
                    return;
                  }
                  const dist = Math.abs(vIdx - Math.round(posRef.current));
                  if (dist === 0) {
                    openFocus(item);
                  } else {
                    velRef.current = 0;
                    targetRef.current = vIdx;
                  }
                }}
                className="absolute top-[47%] left-1/2 h-[360px] w-[275px] will-change-transform sm:h-[420px] sm:w-[335px] lg:h-[465px] lg:w-[395px]"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div
                  ref={(node) => {
                    if (node) glowRefs.current.set(vIdx, node);
                    else glowRefs.current.delete(vIdx);
                  }}
                  className="relative h-full w-full overflow-hidden rounded-[26px] border bg-[#0e100d] transition-colors duration-200"
                >
                  {/* Subtle glass top sheen */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 rounded-[26px] bg-gradient-to-b from-white/[0.07] via-transparent to-black/40"
                  />

                  {/* Media Frame (morphs from full-bleed on side cards to framed upper window on active center card) */}
                  <div
                    ref={(node) => {
                      if (node) mediaWrapRefs.current.set(vIdx, node);
                      else mediaWrapRefs.current.delete(vIdx);
                    }}
                    className="absolute overflow-hidden border border-white/10 bg-[#070707]"
                  >
                    <MediaPreview src={item.src} title={item.title} />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/15"
                    />

                    {/* Top-right Lime Action Pill on Active Card */}
                    <button
                      type="button"
                      ref={(node) => {
                        if (node) badgeRefs.current.set(vIdx, node);
                        else badgeRefs.current.delete(vIdx);
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        openFocus(item);
                      }}
                      aria-label={`Inspect ${item.title}`}
                      className="absolute top-3 right-3 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#0a0a0a] shadow-lg transition-transform duration-200 hover:scale-110"
                      style={{ backgroundColor: lensColor, opacity: 0 }}
                    >
                      <ArrowUpRight className="h-4 w-4 stroke-[2.4]" />
                    </button>
                  </div>

                  {/* Active Center Card Bottom Content */}
                  <div
                    ref={(node) => {
                      if (node) infoRefs.current.set(vIdx, node);
                      else infoRefs.current.delete(vIdx);
                    }}
                    className="absolute inset-x-0 bottom-0 z-20 flex h-[43%] flex-col justify-between px-5 pt-2 pb-5 sm:px-6 sm:pb-6"
                    style={{ opacity: 0 }}
                  >
                    <div className="space-y-1.5">
                      <h3 className="truncate text-lg font-bold tracking-tight text-[#f0ece3] sm:text-[22px]">
                        {item.title}
                      </h3>
                      {item.description && (
                        <p className="line-clamp-2 text-xs leading-relaxed font-light text-[#f0ece3]/65 sm:text-[13.5px]">
                          {item.description}
                        </p>
                      )}
                    </div>

                    {chips.length > 0 && (
                      <div className="flex flex-wrap items-center gap-2 pt-2">
                        {chips.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-[#f0ece3]/15 bg-[#151814] px-3 py-1 text-[11px] font-medium text-[#f0ece3]/85"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Pagination Bar: ←  01 / 03  → */}
      <div className="mt-6 flex items-center justify-center gap-6">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous project"
          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#f0ece3]/15 bg-[#111111]/80 text-[#f0ece3]/75 transition-all duration-200 hover:border-[#b8ff35]/60 hover:text-[#b8ff35]"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>

        <div className="font-mono text-sm tracking-[0.18em] tabular-nums">
          <span className="font-bold" style={{ color: lensColor }}>
            {pad(activeIndex + 1)}
          </span>
          <span className="mx-1.5 text-[#f0ece3]/35">/</span>
          <span className="text-[#f0ece3]/55">{pad(N)}</span>
        </div>

        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next project"
          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#f0ece3]/15 bg-[#111111]/80 text-[#f0ece3]/75 transition-all duration-200 hover:border-[#b8ff35]/60 hover:text-[#b8ff35]"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* Focused Project Preview Modal */}
      {focusedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={focusedItem.title}
          onClick={closeFocus}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-[#b8ff35]/40 bg-[#0e100d] p-4 shadow-[0_0_80px_-15px_rgba(184,255,53,0.3)] sm:p-6"
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <h3 className="text-lg font-bold tracking-tight text-[#f0ece3] uppercase sm:text-xl">
                {focusedItem.title}
              </h3>
              <button
                type="button"
                onClick={closeFocus}
                aria-label="Close preview"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#f0ece3]/15 text-[#f0ece3]/80 transition-colors hover:border-[#b8ff35] hover:text-[#b8ff35]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-black">
              <MediaPreview src={focusedItem.src} title={focusedItem.title} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default LiquidGlassCarousel;
