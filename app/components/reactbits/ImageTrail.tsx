import React, { useRef, useState } from "react";

interface TrailStamp {
  id: number;
  x: number;
  y: number;
  src: string;
  rot: number;
}

interface ImageTrailProps {
  images: string[];
  children: React.ReactNode;
  className?: string;
}

/**
 * Adapted from React Bits ImageTrail (@react-bits/ImageTrail-TS-CSS)
 * Bounded AFTERIMAGE residual trail on pointer move.
 */
export function ImageTrail({ images, children, className = "" }: ImageTrailProps) {
  const [stamps, setStamps] = useState<TrailStamp[]>([]);
  const lastPos = useRef({ x: 0, y: 0 });
  const counter = useRef(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const dist = Math.hypot(x - lastPos.current.x, y - lastPos.current.y);
    if (dist < 75 || images.length === 0) return;

    lastPos.current = { x, y };
    const id = ++counter.current;
    const src = images[id % images.length];
    const rot = ((id * 17) % 24) - 12;

    setStamps((prev) => [...prev.slice(-5), { id, x, y, src, rot }]);
    setTimeout(() => {
      setStamps((prev) => prev.filter((s) => s.id !== id));
    }, 650);
  };

  return (
    <div
      className={className}
      onMouseMove={handleMouseMove}
      style={{ position: "relative", overflow: "hidden" }}
    >
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 2 }}>
        {stamps.map((s) => (
          <img
            key={s.id}
            src={s.src}
            alt=""
            style={{
              position: "absolute",
              left: s.x - 42,
              top: s.y - 42,
              width: 84,
              height: 84,
              objectFit: "cover",
              border: "2px solid #191721",
              opacity: 0.42,
              transform: `rotate(${s.rot}deg)`,
              transition: "opacity 500ms ease, transform 500ms ease",
            }}
          />
        ))}
      </div>
      <div style={{ position: "relative", zIndex: 5 }}>{children}</div>
    </div>
  );
}
