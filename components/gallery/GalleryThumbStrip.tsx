"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { GalleryItem } from "@/lib/gallery";

type GalleryThumbStripProps = {
  readonly items: readonly GalleryItem[];
  readonly activeIndex: number;
  readonly onSelect: (index: number) => void;
  readonly orientation: "horizontal" | "vertical";
};

const THUMB_SIZE = 52;
const THUMB_GAP = 8;

export const GalleryThumbStrip = ({
  items,
  activeIndex,
  onSelect,
  orientation,
}: GalleryThumbStripProps): React.ReactElement => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerSize, setContainerSize] = useState<number>(0);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const measure = () =>
      setContainerSize(
        orientation === "vertical" ? node.clientHeight : node.clientWidth,
      );
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    measure();
    return () => observer.disconnect();
  }, [orientation]);

  const stride = THUMB_SIZE + THUMB_GAP;
  const offset = containerSize / 2 - activeIndex * stride - THUMB_SIZE / 2;

  const isVertical = orientation === "vertical";

  return (
    <div
      ref={containerRef}
      className="pointer-events-auto h-full w-full overflow-hidden"
      role="tablist"
      aria-label="Gallery thumbnails"
    >
      <motion.div
        animate={isVertical ? { y: offset } : { x: offset }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={isVertical ? "flex flex-col" : "flex flex-row items-end h-full"}
        style={{
          gap: `${THUMB_GAP}px`,
          ...(isVertical
            ? { paddingLeft: 12, paddingRight: 8 }
            : { paddingTop: 8, paddingBottom: 12 }),
        }}
      >
        {items.map((item, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Show image ${index + 1} of ${items.length}: ${item.alt}`}
              onClick={() => onSelect(index)}
              className="group relative shrink-0 cursor-pointer focus-visible:outline-none"
              style={{ width: THUMB_SIZE, height: THUMB_SIZE }}
            >
              <span
                className="absolute inset-0 bg-cover bg-center transition-opacity duration-300"
                style={{
                  backgroundImage: `url(${item.thumbSrc})`,
                  opacity: isActive ? 1 : 0.3,
                }}
              />
              {isVertical ? (
                <span
                  className="absolute inset-y-0 left-0 w-px origin-center bg-amber-500 transition-transform duration-300"
                  style={{ transform: `scaleY(${isActive ? 1 : 0})` }}
                />
              ) : (
                <span
                  className="absolute inset-x-0 bottom-0 h-px origin-center bg-amber-500 transition-transform duration-300"
                  style={{ transform: `scaleX(${isActive ? 1 : 0})` }}
                />
              )}
              <span className="absolute inset-0 ring-1 ring-paper/0 transition-[box-shadow] duration-200 group-focus-visible:ring-paper/80" />
            </button>
          );
        })}
      </motion.div>
    </div>
  );
};
