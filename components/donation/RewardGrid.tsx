"use client";

import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { RewardCard } from "./RewardCard";
import type { RewardTier } from "@/lib/rewards";

type RewardGridProps = {
  readonly tiers: readonly RewardTier[];
  readonly selectedRewardId?: string | null;
  readonly onSelect?: (id: string) => void;
  readonly linkToSupport?: boolean;
};

const CustomAmountCard = (): React.ReactElement => (
  <Link
    href="/support"
    className="group flex h-full flex-col items-stretch border border-grey-200 bg-paper transition-colors duration-[var(--duration-base)] ease-[var(--ease-premium)] hover:border-ink md:flex-row md:items-stretch"
  >
    <div className="flex-1 px-6 pt-7 pb-6 md:py-7">
      <p className="font-display text-[48px] leading-[0.88] text-ink sm:text-[56px]">
        Any amount
      </p>
      <p className="mt-3 max-w-xl font-sans text-[14px] leading-[1.5] text-grey-600">
        Skip the tier rewards and donate whatever you&apos;d like.
      </p>
    </div>
    <div className="flex items-center justify-between gap-4 border-t border-grey-100 bg-paper px-6 py-4 transition-colors duration-[var(--duration-base)] ease-[var(--ease-premium)] group-hover:bg-grey-50 md:border-t-0 md:border-l md:px-8 md:py-7">
      <span className="font-sans text-[11px] uppercase tracking-[0.22em] text-ink">
        Donate any amount
      </span>
      <span
        aria-hidden
        className="shrink-0 text-ink transition-transform duration-[var(--duration-base)] ease-[var(--ease-premium)] group-hover:translate-x-1"
      >
        →
      </span>
    </div>
  </Link>
);

export const RewardGrid = ({
  tiers,
  selectedRewardId = null,
  onSelect,
  linkToSupport = false,
}: RewardGridProps): React.ReactElement => (
  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
    {linkToSupport ? (
      <Reveal y={12} className="h-full md:col-span-2">
        <CustomAmountCard />
      </Reveal>
    ) : null}
    {tiers.map((tier, index) => (
      <Reveal key={tier.id} delay={index * 0.04} y={12} className="h-full">
        <RewardCard
          tier={tier}
          selected={selectedRewardId === tier.id}
          onSelect={onSelect}
          href={linkToSupport ? `/support?reward=${tier.id}` : undefined}
          groupBadge={tier.groupId !== undefined ? "Pick one" : null}
        />
      </Reveal>
    ))}
  </div>
);
