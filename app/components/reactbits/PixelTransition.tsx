import React, { useState } from "react";

interface PixelTransitionProps {
  firstContent: React.ReactNode;
  secondContent: React.ReactNode;
  gridSize?: number;
  pixelColor?: string;
  className?: string;
}

/**
 * Adapted from React Bits PixelTransition (@react-bits/PixelTransition-TS-CSS)
 */
export function PixelTransition({
  firstContent,
  secondContent,
  gridSize = 6,
  pixelColor = "#FF3981",
  className = "",
}: PixelTransitionProps) {
  const [active, setActive] = useState(false);

  return (
    <div
      className={className}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onClick={() => setActive((v) => !v)}
      style={{
        position: "relative",
        overflow: "hidden",
        cursor: "pointer",
      }}
    >
      <div style={{ opacity: active ? 0 : 1, transition: "opacity 220ms ease" }}>{firstContent}</div>
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: active ? 1 : 0,
          transition: "opacity 240ms ease 60ms",
        }}
      >
        {secondContent}
      </div>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          display: "grid",
          gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
          gridTemplateRows: `repeat(${gridSize}, 1fr)`,
          pointerEvents: "none",
        }}
      >
        {Array.from({ length: gridSize * gridSize }).map((_, idx) => (
          <span
            key={idx}
            style={{
              backgroundColor: pixelColor,
              opacity: active ? 0 : 0,
              transform: active ? "scale(0.01)" : "scale(0)",
              transition: `transform 260ms ease ${(idx % gridSize) * 28}ms, opacity 260ms ease`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
