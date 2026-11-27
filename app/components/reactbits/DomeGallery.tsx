import React, { useRef, useState } from "react";
import { BRANDS, type BrandProvider } from "~/data/brands";

interface DomeGalleryProps {
  selectedSlug: string;
  onSelect: (brand: BrandProvider) => void;
}

/**
 * Adapted from React Bits DomeGallery / InfiniteMenu interactive exhibition stage.
 * Supports pointer drag, click selection, and keyboard navigation across the 6 brands.
 */
export function DomeGallery({ selectedSlug, onSelect }: DomeGalleryProps) {
  const [rotation, setRotation] = useState(0);
  const dragging = useRef(false);
  const startX = useRef(0);
  const startRot = useRef(0);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    startX.current = e.clientX;
    startRot.current = rotation;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    const dx = e.clientX - startX.current;
    setRotation(startRot.current + dx * 0.35);
  };

  const onPointerUp = () => {
    dragging.current = false;
  };

  return (
    <div
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      role="region"
      aria-label="六大品牌可拖动交互展台"
      style={{
        position: "relative",
        height: 360,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        perspective: "1100px",
        cursor: "grab",
        userSelect: "none",
        touchAction: "pan-y",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "relative",
          width: 220,
          height: 220,
          transformStyle: "preserve-3d",
          transform: `rotateY(${rotation}deg)`,
          transition: dragging.current ? "none" : "transform 480ms cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        {BRANDS.map((brand, i) => {
          const angle = i * (360 / BRANDS.length);
          const isSelected = brand.slug === selectedSlug;
          return (
            <button
              key={brand.slug}
              type="button"
              onClick={() => {
                setRotation(-angle);
                onSelect(brand);
              }}
              style={{
                position: "absolute",
                inset: 0,
                padding: 0,
                border: isSelected ? "4px solid #FF3981" : "2px solid #191721",
                background: "#191721",
                transform: `rotateY(${angle}deg) translateZ(265px)`,
                cursor: "pointer",
                boxShadow: isSelected ? "0 0 0 4px #F7E651" : "6px 6px 0 rgba(25,23,33,0.45)",
                overflow: "hidden",
              }}
              aria-label={`选择品牌 ${brand.name}`}
            >
              <img
                src={brand.artworkPath}
                alt={`${brand.name} 原创品牌艺术封面`}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                draggable={false}
              />
            </button>
          );
        })}
      </div>
      <div
        className="mono-tag"
        style={{
          position: "absolute",
          bottom: 10,
          left: "50%",
          transform: "translateX(-50%)",
          background: "#191721",
          color: "#F7E651",
          padding: "4px 12px",
          pointerEvents: "none",
        }}
      >
        ← 左右拖动展台或点击封面切换品牌 →
      </div>
    </div>
  );
}
