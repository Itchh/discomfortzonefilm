"use client";

import { ButtonLink } from "@/components/ui/Button";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ProgressBar } from "./ProgressBar";
import { formatGbp, formatNumber } from "@/lib/format";

type DonationWidgetProps = {
  readonly raisedGbp: number;
  readonly supporters: number;
  readonly goalGbp: number;
  /** "dark" = frosted glass for video heroes; "light" = paper card for white-bg pages */
  readonly scheme?: "dark" | "light";
};

const schemeClasses = {
  dark: "border border-white/15 bg-black/60 backdrop-blur-md [box-shadow:var(--shadow-widget),0_0_0_1px_rgba(255,255,255,0.05)]",
  light: "border border-grey-200 bg-paper [box-shadow:var(--shadow-widget)]",
} as const;

const amountClasses = {
  dark: "text-paper",
  light: "text-ink",
} as const;

const statsClasses = {
  dark: "text-grey-300",
  light: "text-grey-500",
} as const;

export const DonationWidget = ({
  raisedGbp,
  supporters,
  goalGbp,
  scheme = "dark",
}: DonationWidgetProps): React.ReactElement => {
  const progress = Math.min(100, Math.round((raisedGbp / goalGbp) * 100));

  return (
    <div className={`p-8 ${schemeClasses[scheme]}`}>
      <AnimatedNumber
        value={raisedGbp}
        format="gbp"
        className={`font-display text-[72px] leading-none ${amountClasses[scheme]}`}
      />

      <div className="mt-6">
        <ProgressBar
          raisedGbp={raisedGbp}
          goalGbp={goalGbp}
          height="xl"
          scheme={scheme === "dark" ? "dark" : "light"}
        />
        <p className={`mt-3 font-sans text-[13px] ${statsClasses[scheme]}`}>
          {progress}% of {formatGbp(goalGbp)}
          <span className="mx-1.5 opacity-30" aria-hidden>
            ·
          </span>
          <AnimatedNumber
            value={supporters}
            className={scheme === "dark" ? "text-paper" : "text-ink"}
          />{" "}
          {supporters === 1 ? "supporter" : "supporters"}
        </p>
      </div>

      <div className="mt-8">
        <ButtonLink href="/support" variant="amber" size="lg" fullWidth>
          Support the film
        </ButtonLink>
      </div>
    </div>
  );
};

export const DonationWidgetSkeleton = ({
  scheme = "dark",
}: {
  readonly scheme?: "dark" | "light";
}): React.ReactElement => {
  const pulse =
    scheme === "dark" ? "animate-pulse bg-white/10" : "animate-pulse bg-grey-100";
  return (
    <div className={`p-8 ${schemeClasses[scheme]}`}>
      <div className={`h-[72px] w-3/4 ${pulse}`} />
      <div className={`mt-6 h-3.5 w-full ${pulse}`} />
      <div className={`mt-3 h-4 w-48 ${pulse}`} />
      <div className={`mt-8 h-16 w-full ${pulse}`} />
    </div>
  );
};

export const formatProgressLabel = (raisedGbp: number, goalGbp: number): string => {
  const progress = Math.min(100, Math.round((raisedGbp / goalGbp) * 100));
  return `${formatGbp(raisedGbp)} raised of ${formatGbp(goalGbp)} · ${progress}% · ${formatNumber(0)} supporters`;
};
