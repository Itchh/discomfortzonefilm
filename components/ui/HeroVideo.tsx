"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import * as motion from "motion/react-client";
import type { SiteVideoDoc } from "@/sanity/lib/queries";
import { useHeroIdle } from "@/lib/hero-idle-context";

const subscribeAudioSuppressed = (callback: () => void): (() => void) => {
  document.addEventListener("visibilitychange", callback);
  window.addEventListener("blur", callback);
  window.addEventListener("focus", callback);
  return () => {
    document.removeEventListener("visibilitychange", callback);
    window.removeEventListener("blur", callback);
    window.removeEventListener("focus", callback);
  };
};
const getAudioSuppressedSnapshot = (): boolean =>
  document.hidden || !document.hasFocus();
const getAudioSuppressedServerSnapshot = (): boolean => false;

const useAudioSuppressed = (): boolean =>
  useSyncExternalStore(
    subscribeAudioSuppressed,
    getAudioSuppressedSnapshot,
    getAudioSuppressedServerSnapshot,
  );

const IDLE_TIMEOUT_MS = 2000;
const SUBTLE_ARROW_OPACITY = 0.25;
const FADE_TRANSITION = { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const };
const ACTIVITY_EVENTS = [
  "pointermove",
  "pointerdown",
  "keydown",
  "wheel",
  "touchstart",
  "scroll",
] as const;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

type HeroVideoProps = {
  readonly video: SiteVideoDoc | null;
  readonly children: ReactNode;
  readonly scrollHintHref?: string;
  /** Optional content layered above the video that never fades (e.g. donate widget). */
  readonly persistentSlot?: ReactNode;
};

const subscribeReducedMotion = (callback: () => void): (() => void) => {
  const mql = window.matchMedia(REDUCED_MOTION_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
};

const getReducedMotionSnapshot = (): boolean =>
  window.matchMedia(REDUCED_MOTION_QUERY).matches;

const getReducedMotionServerSnapshot = (): boolean => false;

const usePrefersReducedMotion = (): boolean =>
  useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

const IdlePulseDot = (): React.ReactElement => (
  <span className="relative flex h-1.5 w-1.5">
    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-paper/50" />
    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-paper/70" />
  </span>
);

export const HeroVideo = ({
  video,
  children,
  scrollHintHref = "#story",
  persistentSlot,
}: HeroVideoProps): React.ReactElement => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const isAudioSuppressed = useAudioSuppressed();
  const [isIdle, setIsIdle] = useState(false);
  const [isOutOfView, setIsOutOfView] = useState(false);
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const centerSentinelRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { setIsHeroIdle, setIsHeroInView } = useHeroIdle();

  useEffect(() => {
    setIsHeroIdle(isIdle && !isOutOfView);
    return () => { setIsHeroIdle(false); };
  }, [isIdle, isOutOfView, setIsHeroIdle]);

  useEffect(() => {
    const handler = (): void => {
      if (!document.hidden && document.hasFocus()) setIsIdle(false);
    };
    document.addEventListener("visibilitychange", handler);
    window.addEventListener("focus", handler);
    return () => {
      document.removeEventListener("visibilitychange", handler);
      window.removeEventListener("focus", handler);
    };
  }, []);

  useEffect(() => {
    const sentinel = centerSentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsOutOfView(!entry.isIntersecting);
        setIsHeroInView(entry.isIntersecting);
      },
      { threshold: 0 },
    );
    observer.observe(sentinel);
    return () => {
      observer.disconnect();
      setIsHeroInView(false);
    };
  }, [setIsHeroInView]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const scheduleIdle = (): void => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      idleTimerRef.current = setTimeout(
        () => setIsIdle(true),
        IDLE_TIMEOUT_MS,
      );
    };

    const wake = (): void => {
      setIsIdle(false);
      scheduleIdle();
    };

    scheduleIdle();

    const wakeOptions: AddEventListenerOptions = { passive: true };
    ACTIVITY_EVENTS.forEach((event) =>
      window.addEventListener(event, wake, wakeOptions),
    );

    return () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      ACTIVITY_EVENTS.forEach((event) =>
        window.removeEventListener(event, wake, wakeOptions),
      );
    };
  }, [prefersReducedMotion]);

  const showOverlay = prefersReducedMotion || !isIdle;
  const shouldBeMuted = !isIdle || isAudioSuppressed || isOutOfView;

  // Drive the video element's muted state via ref so unmuting can succeed
  // even after autoplay has started in muted mode.
  useEffect(() => {
    const node = videoRef.current;
    if (!node) return;
    node.muted = shouldBeMuted;
  }, [shouldBeMuted]);

  return (
    <section
      ref={sectionRef}
      className="relative z-[2] h-[100svh] overflow-hidden bg-ink text-paper"
    >
      <div ref={centerSentinelRef} aria-hidden className="pointer-events-none absolute top-1/2 left-0 h-px w-full" />

      <div className="absolute inset-0">
        <div className="absolute inset-0 scale-[1.15]">
          {video !== null && video.videoUrl.length > 0 ? (
            <video
              ref={videoRef}
              src={video.videoUrl}
              poster={video.posterUrl ?? undefined}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              aria-label={video.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <div
              role="img"
              aria-label="Hero video placeholder — upload the trailer in /studio"
              className="flex h-full w-full items-center justify-center bg-ink"
            >
              <p className="font-sans text-[12px] uppercase tracking-[0.24em] text-paper/40">
                Trailer coming soon
              </p>
            </div>
          )}
        </div>
        <div className="absolute inset-0 z-10" aria-hidden />
      </div>

      <motion.div
        initial={false}
        animate={{ opacity: showOverlay ? 1 : 0 }}
        transition={FADE_TRANSITION}
        className="pointer-events-none absolute inset-0 z-20"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
      </motion.div>

      <motion.div
        initial={false}
        animate={{ opacity: showOverlay ? 1 : 0 }}
        transition={FADE_TRANSITION}
        className="relative z-30 flex h-[100svh] flex-col"
        aria-hidden={!showOverlay}
        style={{ pointerEvents: showOverlay ? "auto" : "none" }}
      >
        {children}

        <motion.div
          initial={false}
          animate={{ opacity: showOverlay ? 0.6 : 0 }}
          transition={FADE_TRANSITION}
          className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2"
          aria-hidden
        >
          <div className="flex items-center gap-2.5 rounded-full border border-paper/20 bg-ink/40 px-4 py-2 backdrop-blur-sm">
            <IdlePulseDot />
            <span className="whitespace-nowrap font-sans text-[11px] uppercase tracking-[0.24em] text-paper/80">
              Stay still to watch
            </span>
          </div>
        </motion.div>
      </motion.div>

      {persistentSlot && (
        <div className="pointer-events-none absolute inset-0 z-[35]">
          <div className="pointer-events-auto h-full">{persistentSlot}</div>
        </div>
      )}

      <motion.a
        href={scrollHintHref}
        aria-label="Scroll to story"
        initial={false}
        animate={{ opacity: showOverlay ? 0 : SUBTLE_ARROW_OPACITY }}
        transition={FADE_TRANSITION}
        className="absolute bottom-8 left-1/2 z-40 -translate-x-1/2 text-paper hover:opacity-100"
      >
        <span className="flex flex-col items-center gap-3">
          <span className="font-sans text-[11px] uppercase tracking-[0.24em]">
            Scroll
          </span>
          <motion.span
            aria-hidden
            animate={{ y: [0, 6, 0] }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="block h-8 w-px bg-paper/70"
          />
        </span>
      </motion.a>
    </section>
  );
};
