"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { useHeroIdle } from "@/lib/hero-idle-context";

type DonateChipProps = {
  readonly raisedGbp: number;
  readonly goalGbp: number;
  /** When true, renders inline (no fixed positioning) — for the showcase. */
  readonly inline?: boolean;
};

export const DonateChip = ({
  raisedGbp,
  goalGbp,
  inline = false,
}: DonateChipProps): React.ReactElement | null => {
  const pathname = usePathname();
  const { isHeroIdle } = useHeroIdle();

  const progress = Math.min(100, Math.round((raisedGbp / goalGbp) * 100));

  if (!inline && pathname === "/support") return null;
  const wrapperClass = inline
    ? "inline-block"
    : "fixed bottom-6 left-1/2 z-[1] -translate-x-1/2";

  return (
    <motion.div
      className={wrapperClass}
      initial={inline ? false : { opacity: 0, y: 24 }}
      animate={inline ? undefined : { opacity: isHeroIdle ? 0 : 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: inline ? 0 : 0.4 }}
      style={inline ? undefined : { pointerEvents: isHeroIdle ? "none" : "auto" }}
    >
      <Link
        href="/support"
        aria-label={`${raisedGbp.toLocaleString("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 })} raised — ${progress}% funded. Support the film.`}
        className="group inline-flex items-center gap-3 rounded-full bg-amber-500 px-5 py-3 font-sans text-[14px] font-medium text-ink shadow-[0_8px_24px_-8px_rgba(249,115,22,0.6)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
      >
        <LivePulseDot />

        <span className="whitespace-nowrap tabular-nums">
          <AnimatedNumber value={raisedGbp} format="gbp" /> raised
        </span>

        <span className="text-ink/40" aria-hidden>·</span>

        {/* Mini progress track */}
        <span className="flex items-center gap-2">
          <span className="relative h-[3px] w-12 overflow-hidden rounded-full bg-ink/20">
            <motion.span
              className="absolute inset-y-0 left-0 rounded-full bg-ink"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            />
          </span>
          <span className="tabular-nums">{progress}%</span>
        </span>

        <span className="text-ink/40" aria-hidden>·</span>

        <span className="whitespace-nowrap uppercase tracking-tight">
          Support
          <span
            className="ml-1.5 inline-block transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden
          >
            →
          </span>
        </span>
      </Link>
    </motion.div>
  );
};

const LivePulseDot = (): React.ReactElement => (
  <span className="relative flex h-2 w-2" aria-hidden>
    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink opacity-60" />
    <span className="relative inline-flex h-2 w-2 rounded-full bg-ink" />
  </span>
);
