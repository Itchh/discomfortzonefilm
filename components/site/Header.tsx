"use client";

import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import logoWhite from "@/public/logo-white.png";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { useHeroIdle } from "@/lib/hero-idle-context";
import { useLenisRef } from "@/lib/lenis-context";

type HeaderProps = {
  readonly variant?: "overlay" | "solid";
};

const navItems = [
  { href: "/project", label: "Project" },
  { href: "/gallery", label: "Gallery" },
  { href: "/support", label: "Support" },
] as const;

export const Header = ({
  variant = "overlay",
}: HeaderProps): React.ReactElement => {
  const [isScrolled, setIsScrolled] = useState(variant === "solid");
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const { isHeroIdle } = useHeroIdle();
  const lenisRef = useLenisRef();
  const pathname = usePathname();

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (variant === "solid") return;
    setIsScrolled(latest > 24);
  });

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Pause/resume Lenis with menu
  useEffect(() => {
    if (menuOpen) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
    return () => { lenisRef.current?.start(); };
  }, [menuOpen, lenisRef]);

  // Close on Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        initial={false}
        animate={{
          opacity: isHeroIdle ? 0 : 1,
          backgroundColor: isScrolled || menuOpen ? "rgba(10,10,10,1)" : "rgba(10,10,10,0)",
          backdropFilter: isScrolled ? "blur(8px)" : "blur(0px)",
        }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ pointerEvents: isHeroIdle ? "none" : "auto" }}
      >
        <Container width="wide" className="flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center">
            <Image
              src={logoWhite}
              alt="Discomfort Zone"
              className="w-full min-w-[160px] max-w-[250px]"
              style={{ height: "auto" }}
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              item.href === "/support" ? (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex h-10 items-center bg-amber-500 px-5 font-sans text-[13px] uppercase tracking-[0.12em] text-ink transition-colors duration-200 hover:bg-amber-400"
                >
                  {item.label}
                </Link>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="font-sans text-[14px] uppercase tracking-[0.12em] text-paper transition-opacity duration-200 hover:opacity-70"
                >
                  {item.label}
                </Link>
              )
            ))}
          </nav>

          {/* Hamburger button — mobile only */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
            className="relative flex h-10 w-10 flex-col items-center justify-center gap-[6px] md:hidden"
          >
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="block h-[1.5px] w-6 bg-paper"
            />
            <motion.span
              animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.2 }}
              className="block h-[1.5px] w-6 bg-paper"
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="block h-[1.5px] w-6 bg-paper"
            />
          </button>
        </Container>
      </motion.header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col bg-ink px-6 pt-32 pb-16 md:hidden"
          >
            <nav className="flex flex-col gap-2">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={item.href}
                    className={
                      item.href === "/support"
                        ? "block font-display text-[56px] leading-[1.0] text-amber-500 transition-opacity duration-200 hover:opacity-70"
                        : "block font-display text-[56px] leading-[1.0] text-paper transition-opacity duration-200 hover:opacity-50"
                    }
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
