"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";

const EASE = "cubic-bezier(0.76, 0, 0.24, 1)";
const COVERED = "inset(0% 0 0% 0)";
const HIDDEN_BOTTOM = "inset(100% 0 0% 0)";
const HIDDEN_TOP = "inset(0% 0 100% 0)";
const COVER_DURATION_MS = 700; // 500ms animation + 200ms safety buffer

const NULL_PATHS = ["/studio"];

export const PageCurtain = (): React.ReactElement | null => {
  const pathname = usePathname();
  const router = useRouter();
  // Hooks must all be called before any conditional return (Rules of Hooks)
  const ref = useRef<HTMLDivElement>(null);
  const isNavigating = useRef(false);

  // New page loaded — snap to covered, then reveal upward.
  useEffect(() => {
    if (NULL_PATHS.some((p) => pathname.startsWith(p))) return;
    const el = ref.current;
    if (!el) return;
    isNavigating.current = false;
    el.style.transition = "none";
    el.style.clipPath = COVERED;
    void getComputedStyle(el).clipPath; // force layout flush before transition
    el.style.transition = `clip-path 0.65s ${EASE}`;
    el.style.clipPath = HIDDEN_TOP;
  }, [pathname]);

  // Capture phase — runs before Next.js's Link handler
  useEffect(() => {
    const handleClick = (e: MouseEvent): void => {
      if (isNavigating.current) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const anchor = (e.target as Element).closest("a");
      if (!anchor) return;
      if (anchor.target === "_blank") return;
      const href = anchor.getAttribute("href");
      if (!href || !href.startsWith("/") || href.startsWith("//")) return;

      e.preventDefault();
      e.stopImmediatePropagation();
      isNavigating.current = true;

      const el = ref.current;
      if (!el) return;

      // Snap to bottom edge (invisible), then sweep up to cover
      el.style.transition = "none";
      el.style.clipPath = HIDDEN_BOTTOM;
      void getComputedStyle(el).clipPath; // force layout flush
      el.style.transition = `clip-path 0.5s ${EASE}`;
      el.style.clipPath = COVERED;

      const navigate = (): void => {
        router.push(href);
      };

      // Guard: only fire on the clip-path transition completing on this element,
      // not on bubbled events from children or other CSS properties.
      const handleTransitionEnd = (event: TransitionEvent): void => {
        if (event.target !== el || event.propertyName !== "clip-path") return;
        clearTimeout(fallbackId);
        el.removeEventListener("transitionend", handleTransitionEnd);
        navigate();
      };

      // Fallback: if transitionend never fires (tab hidden, Safari quirk,
      // interrupted animation), navigate anyway after the animation window.
      const fallbackId = setTimeout(() => {
        el.removeEventListener("transitionend", handleTransitionEnd);
        navigate();
      }, COVER_DURATION_MS);

      el.addEventListener("transitionend", handleTransitionEnd);
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [router]);

  if (NULL_PATHS.some((p) => pathname.startsWith(p))) return null;

  return (
    <div
      ref={ref}
      className="pointer-events-none fixed inset-0 z-[9999] flex items-center justify-center bg-ink"
      style={{ clipPath: COVERED }}
    >
      <Image
        src="/logo-white.png"
        alt="Discomfort Zone"
        width={320}
        height={80}
        className="w-64 select-none"
        priority
        draggable={false}
      />
    </div>
  );
};
