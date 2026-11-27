import React, { useEffect, useRef, useState } from "react";

interface ScrollVelocityProps {
  texts: string[];
  baseVelocity?: number;
  className?: string;
}

/**
 * Adapted from React Bits ScrollVelocity (@react-bits/ScrollVelocity-TS-CSS)
 * Modulates marquee speed smoothly with scroll velocity, SSR/prerender-safe.
 */
export function ScrollVelocity({ texts, baseVelocity = 45, className = "" }: ScrollVelocityProps) {
  const [offset, setOffset] = useState(0);
  const velocityBoost = useRef(0);
  const lastScrollY = useRef(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    lastScrollY.current = window.scrollY;
    const onScroll = () => {
      const curr = window.scrollY;
      const delta = curr - lastScrollY.current;
      lastScrollY.current = curr;
      velocityBoost.current = Math.max(-280, Math.min(280, delta * 6));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      velocityBoost.current *= 0.92;
      setOffset((prev) => (prev + (baseVelocity + velocityBoost.current) * dt) % 1000);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [baseVelocity]);

  return (
    <div
      className={className}
      style={{
        overflow: "hidden",
        whiteSpace: "nowrap",
        width: "100%",
        userSelect: "none",
      }}
      aria-hidden="true"
    >
      {texts.map((text, rowIdx) => {
        const dir = rowIdx % 2 === 0 ? -1 : 1;
        const x = ((offset * dir) % 500) - 250;
        return (
          <div
            key={rowIdx}
            style={{
              display: "inline-flex",
              gap: "2.5rem",
              transform: `translate3d(${x.toFixed(1)}px, 0, 0)`,
              willChange: "transform",
            }}
          >
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i}>{text}</span>
            ))}
          </div>
        );
      })}
    </div>
  );
}
