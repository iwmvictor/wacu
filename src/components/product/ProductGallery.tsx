"use client";
import React, { useState, useRef } from "react";
import Image from "next/image";
import { ZoomIn, ChevronLeft, ChevronRight } from "lucide-react";

interface Props { images: string[]; name: string; }

export default function ProductGallery({ images, name }: Props) {
  const [main, setMain] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const imgRef = useRef<HTMLDivElement>(null);

  const prev = () => setMain((i) => (i - 1 + images.length) % images.length);
  const next = () => setMain((i) => (i + 1) % images.length);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imgRef.current) return;
    const rect = imgRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
  };

  return (
    <div style={{ position: "sticky", top: "calc(var(--header-h) + 1rem)", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
      {/* Main image */}
      <div
        ref={imgRef}
        onMouseEnter={() => setZoomed(true)}
        onMouseLeave={() => setZoomed(false)}
        onMouseMove={handleMouseMove}
        style={{ position: "relative", aspectRatio: "4/3", borderRadius: "var(--r-xl)", overflow: "hidden", background: "var(--card)", cursor: zoomed ? "zoom-out" : "zoom-in", border: "1px solid var(--border)" }}
      >
        <Image
          key={images[main]}
          src={images[main]}
          alt={`${name} — image ${main + 1}`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          style={{
            objectFit: "cover",
            transition: zoomed ? "none" : "opacity 0.3s ease",
            transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
            transform: zoomed ? "scale(1.9)" : "scale(1)",
            transitionProperty: zoomed ? "transform" : "opacity, transform",
            transitionDuration: zoomed ? "0.1s" : "0.4s",
          }}
          priority
        />
        {/* Zoom hint */}
        {!zoomed && (
          <div style={{ position: "absolute", bottom: "0.75rem", right: "0.75rem", display: "flex", alignItems: "center", gap: "0.3rem", background: "rgba(28,28,28,0.7)", backdropFilter: "blur(8px)", padding: "0.3rem 0.6rem", borderRadius: "var(--r-md)", fontSize: "11px", color: "rgba(243,240,234,0.8)" }}>
            <ZoomIn size={11} /> Hover to zoom
          </div>
        )}
        {/* Navigation arrows (when multiple images) */}
        {images.length > 1 && (
          <>
            <button onClick={prev} style={{ position: "absolute", left: "0.6rem", top: "50%", transform: "translateY(-50%)", width: "2rem", height: "2rem", background: "rgba(28,28,28,0.7)", backdropFilter: "blur(8px)", borderRadius: "var(--r-md)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", border: "1px solid rgba(255,255,255,0.1)" }}>
              <ChevronLeft size={16} />
            </button>
            <button onClick={next} style={{ position: "absolute", right: "0.6rem", top: "50%", transform: "translateY(-50%)", width: "2rem", height: "2rem", background: "rgba(28,28,28,0.7)", backdropFilter: "blur(8px)", borderRadius: "var(--r-md)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", border: "1px solid rgba(255,255,255,0.1)" }}>
              <ChevronRight size={16} />
            </button>
          </>
        )}
        {/* Counter */}
        {images.length > 1 && (
          <div style={{ position: "absolute", bottom: "0.75rem", left: "0.75rem", fontSize: "11px", color: "rgba(243,240,234,0.7)", background: "rgba(28,28,28,0.6)", backdropFilter: "blur(8px)", padding: "0.25rem 0.55rem", borderRadius: "var(--r-md)" }}>
            {main + 1} / {images.length}
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div style={{ display: "flex", gap: "0.5rem", overflowX: "auto", paddingBottom: "0.2rem" }}>
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setMain(i)}
              style={{ width: "4rem", height: "3.5rem", borderRadius: "var(--r-md)", overflow: "hidden", position: "relative", flexShrink: 0, border: `2px solid ${main === i ? "var(--accent)" : "transparent"}`, transition: "border-color var(--ease)", background: "var(--card)", opacity: main === i ? 1 : 0.65 }}
            >
              <Image src={img} alt={`${name} ${i + 1}`} fill sizes="64px" style={{ objectFit: "cover" }} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
