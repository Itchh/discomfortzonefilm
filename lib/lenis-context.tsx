"use client";

import Lenis from "lenis";
import { createContext, useContext, useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";

type LenisRef = React.MutableRefObject<Lenis | null>;

const LenisContext = createContext<LenisRef>({ current: null });

export const useLenisRef = (): LenisRef => useContext(LenisContext);

const EXCLUDED_PATHS = new Set(["/gallery"]);

export const LenisProvider = ({
  children,
}: {
  readonly children: ReactNode;
}): React.ReactElement => {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const excluded = EXCLUDED_PATHS.has(pathname);

  useEffect(() => {
    if (excluded) return;

    const lenis = new Lenis();
    lenisRef.current = lenis;

    let rafId: number;
    const raf = (time: number): void => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [excluded]);

  return <LenisContext.Provider value={lenisRef}>{children}</LenisContext.Provider>;
};
