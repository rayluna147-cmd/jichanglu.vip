import React, { useEffect, useMemo, useRef, useState } from "react";
import styles from "./OrbitImages.module.css";

export type OrbitShape = "ellipse" | "tilted" | "figure8" | "asymmetric";

export interface OrbitImageItem {
  id: string;
  src: string;
  alt: string;
  label: string;
  brandSlug?: string;
}

export interface OrbitImagesProps {
  items: OrbitImageItem[];
  shape?: OrbitShape;
  speed?: number; // 0.3 to 2.5
  paused?: boolean;
  direction?: "cw" | "ccw";
  activeId?: string | null;
  showPath?: boolean;
  onSelectItem?: (item: OrbitImageItem) => void;
  children?: React.ReactNode;
}

function getPointOnShape(shape: OrbitShape, t: number, w: number, h: number): { x: number; y: number; scale: number } {
  const angle = t * Math.PI * 2;
  const cx = w / 2;
  const cy = h / 2;
  // Keep orbit outside the center safe zone
  const rx = w * 0.44;
  const ry = h * 0.43;

  if (shape === "ellipse") {
    return {
      x: cx + Math.cos(angle) * rx,
      y: cy + Math.sin(angle) * ry,
      scale: 0.92 + 0.14 * Math.sin(angle),
    };
  }

  if (shape === "tilted") {
    const tilt = -0.32;
    const ex = Math.cos(angle) * rx;
    const ey = Math.sin(angle) * (ry * 0.88);
    return {
      x: cx + ex * Math.cos(tilt) - ey * Math.sin(tilt),
      y: cy + ex * Math.sin(tilt) + ey * Math.cos(tilt),
      scale: 0.9 + 0.16 * Math.cos(angle),
    };
  }

  if (shape === "figure8") {
    // Wide outer figure-8 perimeter so center text stays clear
    const x = cx + Math.cos(angle) * rx;
    const y = cy + Math.sin(angle) * ry * (0.82 + 0.22 * Math.cos(angle * 2));
    return {
      x,
      y,
      scale: 0.88 + 0.18 * Math.sin(angle * 2),
    };
  }

  // asymmetric outer orbital polygon curve
  const rMod = 1 + 0.08 * Math.cos(angle * 3);
  return {
    x: cx + Math.cos(angle) * rx * rMod,
    y: cy + Math.sin(angle) * ry * (1 - 0.06 * Math.sin(angle * 2)),
    scale: 0.9 + 0.15 * Math.sin(angle + 0.7),
  };
}

function buildSvgPath(shape: OrbitShape, w: number, h: number): string {
  const steps = 96;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const pt = getPointOnShape(shape, i / steps, w, h);
    pts.push(`${i === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`);
  }
  return `${pts.join(" ")} Z`;
}

/**
 * Adapted from React Bits OrbitImages (@react-bits/OrbitImages-TS-CSS)
 * Extended with interactive shape switching, speed control, direction reversal,
 * pause/play, hover scale, brand selection, and center safe-zone protection.
 */
export function OrbitImages({
  items,
  shape = "tilted",
  speed = 1,
  paused = false,
  direction = "cw",
  activeId = null,
  showPath = true,
  onSelectItem,
  children,
}: OrbitImagesProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [dims, setDims] = useState({ w: 1080, h: 560 });
  const [phase, setPhase] = useState(0);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = frameRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setDims({ w: rect.width, h: rect.height });
      }
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const dirSign = direction === "cw" ? 1 : -1;
      setPhase((prev) => (prev + dt * 0.042 * speed * dirSign + 1) % 1);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [paused, reducedMotion, speed, direction]);

  const pathD = useMemo(() => buildSvgPath(shape, dims.w, dims.h), [shape, dims.w, dims.h]);

  return (
    <div className={styles.stage} data-orbit-shape={shape}>
      <div className={styles.orbitLayer} aria-hidden={false}>
        <div ref={frameRef} className={styles.svgFrame}>
          {showPath && (
            <svg className={styles.trackSvg} viewBox={`0 0 ${dims.w} ${dims.h}`} aria-hidden="true">
              <path
                d={pathD}
                fill="none"
                stroke="#191721"
                strokeWidth="1.5"
                strokeDasharray="6 8"
                opacity="0.32"
              />
            </svg>
          )}

          {items.map((item, idx) => {
            const t = (phase + idx / Math.max(items.length, 1)) % 1;
            const pt = getPointOnShape(shape, t, dims.w, dims.h);
            const isActive = activeId === item.id;
            const isHovered = hoveredId === item.id;
            const finalScale = isHovered ? pt.scale * 1.18 : isActive ? pt.scale * 1.12 : pt.scale;

            return (
              <button
                key={item.id}
                type="button"
                className={`${styles.orbitItem} ${isActive ? styles.orbitItemActive : ""}`}
                style={{
                  transform: `translate3d(${pt.x.toFixed(1)}px, ${pt.y.toFixed(1)}px, 0) scale(${finalScale.toFixed(3)})`,
                }}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => onSelectItem?.(item)}
                aria-label={`查看 ${item.label}`}
              >
                <img src={item.src} alt={item.alt} className={styles.orbitImg} loading="eager" />
                <span className={styles.orbitBadge}>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.safeCenter}>{children}</div>
    </div>
  );
}
