"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { GalleryItem } from "@/lib/gallery";
import { GalleryCaption } from "./GalleryCaption";
import { GalleryCounter } from "./GalleryCounter";
import { GalleryHero } from "./GalleryHero";
import { GalleryLogo } from "./GalleryLogo";
import { GalleryThumbStrip } from "./GalleryThumbStrip";

type GalleryClientProps = {
  readonly items: readonly GalleryItem[];
};

const WHEEL_THRESHOLD = 80;
const TOUCH_THRESHOLD = 40;
const STEP_COOLDOWN_MS = 600;
const MOBILE_BREAKPOINT = 768;

const getMobileOrientation = (): "horizontal" | "vertical" =>
  typeof window !== "undefined" && window.innerWidth < MOBILE_BREAKPOINT
    ? "horizontal"
    : "vertical";

export const GalleryClient = ({
  items,
}: GalleryClientProps): React.ReactElement => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [orientation, setOrientation] = useState<"horizontal" | "vertical">(
    getMobileOrientation,
  );
  const lastStepAtRef = useRef<number>(0);
  const wheelAccumRef = useRef<number>(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const lastIndex = items.length - 1;

  useEffect(() => {
    const handler = () => setOrientation(getMobileOrientation());
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  const stepBy = useCallback(
    (delta: 1 | -1): void => {
      const now = performance.now();
      if (now - lastStepAtRef.current < STEP_COOLDOWN_MS) return;
      lastStepAtRef.current = now;
      setDirection(delta);
      setActiveIndex((current) => {
        const total = lastIndex + 1;
        return (current + delta + total) % total;
      });
    },
    [lastIndex],
  );

  const jumpTo = useCallback(
    (index: number): void => {
      if (index < 0 || index > lastIndex) return;
      setActiveIndex((current) => {
        if (current === index) return current;
        setDirection(index > current ? 1 : -1);
        lastStepAtRef.current = performance.now();
        return index;
      });
    },
    [lastIndex],
  );

  useEffect(() => {
    const onWheel = (event: WheelEvent): void => {
      event.preventDefault();
      if (performance.now() - lastStepAtRef.current < STEP_COOLDOWN_MS) {
        wheelAccumRef.current = 0;
        return;
      }
      // trackpads emit many small deltas — accumulate so a single swipe = one step
      wheelAccumRef.current += event.deltaY;
      if (wheelAccumRef.current >= WHEEL_THRESHOLD) {
        stepBy(1);
        wheelAccumRef.current = 0;
      } else if (wheelAccumRef.current <= -WHEEL_THRESHOLD) {
        stepBy(-1);
        wheelAccumRef.current = 0;
      }
    };
    const onKey = (event: KeyboardEvent): void => {
      switch (event.key) {
        case "ArrowDown":
        case "ArrowRight":
        case "PageDown":
        case " ":
          event.preventDefault();
          stepBy(1);
          break;
        case "ArrowUp":
        case "ArrowLeft":
        case "PageUp":
          event.preventDefault();
          stepBy(-1);
          break;
        case "Home":
          event.preventDefault();
          jumpTo(0);
          break;
        case "End":
          event.preventDefault();
          jumpTo(lastIndex);
          break;
        default:
          break;
      }
    };
    const onTouchStart = (event: TouchEvent): void => {
      const touch = event.touches[0];
      if (touch) touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    };
    const onTouchEnd = (event: TouchEvent): void => {
      const start = touchStartRef.current;
      const touch = event.changedTouches[0];
      if (!start || !touch) return;
      const dx = start.x - touch.clientX;
      const dy = start.y - touch.clientY;
      // Use whichever axis had more movement
      if (Math.abs(dx) >= Math.abs(dy)) {
        if (dx > TOUCH_THRESHOLD) stepBy(1);
        else if (dx < -TOUCH_THRESHOLD) stepBy(-1);
      } else {
        if (dy > TOUCH_THRESHOLD) stepBy(1);
        else if (dy < -TOUCH_THRESHOLD) stepBy(-1);
      }
      touchStartRef.current = null;
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [stepBy, jumpTo, lastIndex]);

  const activeItem = items[activeIndex];
  if (!activeItem) {
    throw new Error(
      `[GalleryClient] activeIndex ${activeIndex} is out of range for items array of length ${items.length}.`,
    );
  }

  const isVertical = orientation === "vertical";
  const axis = isVertical ? "y" : "x";

  return (
    <section
      role="region"
      aria-roledescription="image gallery"
      aria-label="Project gallery"
      className="fixed inset-0 overflow-hidden bg-ink text-paper select-none"
    >
      {/* Full-bleed hero */}
      <div className="absolute inset-0">
        <GalleryHero item={activeItem} direction={direction} axis={axis} />
      </div>

      {/* Left-edge gradient — desktop only */}
      {isVertical && (
        <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-ink/70 to-transparent" />
      )}

      {/* Top gradient */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-ink/50 to-transparent" />

      {/* Bottom gradient */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink/60 to-transparent" />

      {/* Thumbnail strip */}
      <div
        className={
          isVertical
            ? "absolute inset-y-0 left-0 w-[68px]"
            : "absolute inset-x-0 bottom-0 h-[68px]"
        }
      >
        <GalleryThumbStrip
          items={items}
          activeIndex={activeIndex}
          onSelect={jumpTo}
          orientation={orientation}
        />
      </div>

      {/* Logo — top left */}
      <div className="pointer-events-none absolute left-4 top-4 z-10 sm:left-6 lg:left-16">
        <div className="pointer-events-auto">
          <GalleryLogo />
        </div>
      </div>

      {/* Counter — top right */}
      <div className="pointer-events-none absolute right-4 top-4 z-10 sm:right-6 lg:right-16">
        <GalleryCounter current={activeIndex + 1} total={items.length} />
      </div>

      {/* Caption */}
      <div
        className={
          isVertical
            ? "pointer-events-none absolute bottom-5 left-[84px] right-4 z-10 sm:right-6 lg:right-16"
            : "pointer-events-none absolute bottom-[80px] left-4 right-4 z-10 sm:left-6 sm:right-6 lg:left-16 lg:right-16"
        }
      >
        <GalleryCaption
          caption={activeItem.caption}
          itemId={activeItem.id}
          direction={direction}
        />
      </div>
    </section>
  );
};
