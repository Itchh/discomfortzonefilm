"use client";

import { flushSync } from "react-dom";
import { loadStripe } from "@stripe/stripe-js";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { RewardCard } from "./RewardCard";
import { RewardCheckoutModal } from "./RewardCheckoutModal";
import type { RewardTier } from "@/lib/rewards";

type RewardGridCheckoutProps = {
  readonly tiers: readonly RewardTier[];
  readonly publishableKey: string | null;
};

type ViewTransitionHandle = {
  readonly finished: Promise<void>;
};

const vtSupported = (): boolean =>
  typeof document !== "undefined" &&
  typeof document.startViewTransition === "function" &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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

export const RewardGridCheckout = ({
  tiers,
  publishableKey,
}: RewardGridCheckoutProps): React.ReactElement => {
  // Kick off the Stripe.js CDN fetch as soon as the grid mounts so it's ready
  // by the time the user clicks a card. loadStripe is internally cached, so
  // StripeCheckout re-using it later costs nothing extra.
  useEffect(() => {
    if (publishableKey !== null) void loadStripe(publishableKey);
  }, [publishableKey]);

  const [activeTier, setActiveTier] = useState<RewardTier | null>(null);
  // Tracks which card gets the viewTransitionName at any given moment.
  // Only one card should ever hold a name — the one participating in the morph.
  const [transitioningTierId, setTransitioningTierId] = useState<string | null>(null);

  const openModal = useCallback((tier: RewardTier): void => {
    if (vtSupported()) {
      // Step 1: give ONLY this card its VT name (synchronous render before VT starts).
      flushSync(() => setTransitioningTierId(tier.id));
      // Step 2: browser captures old state (one card with name) → callback runs →
      // modal mounts (panel gets name), card loses name → browser captures new state.
      document.startViewTransition(() => {
        flushSync(() => {
          setActiveTier(tier);
          setTransitioningTierId(null);
        });
      });
    } else {
      setActiveTier(tier);
    }
  }, []);

  const closeModal = useCallback((): void => {
    if (activeTier !== null && vtSupported()) {
      const closingId = activeTier.id;
      // Browser captures old state (modal panel with name) → callback runs →
      // modal unmounts, card gets name back → browser captures new state.
      const vt = document.startViewTransition(() => {
        flushSync(() => {
          setActiveTier(null);
          setTransitioningTierId(closingId);
        });
      }) as ViewTransitionHandle;
      // Clear the name once the animation finishes so the card returns to normal.
      void vt.finished.then(() => setTransitioningTierId(null));
    } else {
      setActiveTier(null);
      setTransitioningTierId(null);
    }
  }, [activeTier]);

  return (
    <>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Reveal y={12} className="h-full md:col-span-2">
          <CustomAmountCard />
        </Reveal>
        {tiers.map((tier, index) => (
          <Reveal
            key={tier.id}
            delay={index * 0.04}
            y={12}
            className="h-full"
          >
            <RewardCard
              tier={tier}
              onClick={() => openModal(tier)}
              isTransitionSource={transitioningTierId === tier.id}
              groupBadge={tier.groupId !== undefined ? "Pick one" : null}
            />
          </Reveal>
        ))}
      </div>

      <RewardCheckoutModal
        tier={activeTier}
        publishableKey={publishableKey}
        onClose={closeModal}
      />
    </>
  );
};
