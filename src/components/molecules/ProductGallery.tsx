"use client";

import Image from "next/image";
import { useState, useRef, useCallback } from "react";
import { cn } from "@/lib/utils/cn";

export interface ProductGalleryProps {
  images: string[];
  alt: string;
  badge?: React.ReactNode;
  outOfStock?: boolean;
  className?: string;
}

export default function ProductGallery({
  images,
  alt,
  badge,
  outOfStock,
  className,
}: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [zoom, setZoom] = useState({ x: 50, y: 50, active: false });
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedImage = images[selectedIndex] ?? images[0];

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setZoom((z) => (z.active ? { ...z, x, y } : z));
    },
    []
  );

  const handleMouseEnter = useCallback(() => setZoom((z) => ({ ...z, active: true })), []);
  const handleMouseLeave = useCallback(() => setZoom((z) => ({ ...z, active: false })), []);

  return (
    <div className={cn("space-y-4", className)}>
      {/* Main image with zoom */}
      <div
        ref={containerRef}
        className="relative aspect-[3/4] overflow-hidden bg-neutral-100 rounded-lg"
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className="relative w-full h-full overflow-hidden">
          <Image
            src={selectedImage}
            alt={alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center select-none pointer-events-none"
            draggable={false}
          />
          {/* Zoom lens: 2x area under cursor */}
          {zoom.active && (
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `url(${selectedImage}) no-repeat`,
                backgroundSize: "200% 200%",
                backgroundPosition: `${100 - zoom.x * 2}% ${100 - zoom.y * 2}%`,
                clipPath: "circle(140px at 50% 50%)",
              }}
            />
          )}
        </div>
        {badge}
        {outOfStock && (
          <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
            <span className="text-sm font-medium uppercase tracking-wide text-neutral-700">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
          {images.slice(0, 5).map((src, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setSelectedIndex(i)}
              className={cn(
                "relative aspect-[3/4] overflow-hidden rounded-lg border-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2",
                selectedIndex === i
                  ? "border-neutral-900"
                  : "border-transparent hover:border-neutral-300"
              )}
            >
              <Image
                src={src}
                alt={`${alt} view ${i + 1}`}
                fill
                sizes="(max-width: 640px) 33vw, 12vw"
                className="object-cover object-center"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
