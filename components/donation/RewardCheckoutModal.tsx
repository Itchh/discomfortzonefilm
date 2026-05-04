"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import type { RewardTier } from "@/lib/rewards";
import { Skeleton } from "@/components/ui/Skeleton";
import { formatGbp } from "@/lib/format";
import { useLenisRef } from "@/lib/lenis-context";

const StripeCheckout = dynamic(
  () => import("./StripeCheckout").then((mod) => mod.StripeCheckout),
  {
    ssr: false,
    loading: () => (
      <div className="space-y-3 p-6">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-40 w-full" />
      </div>
    ),
  },
);

type RewardCheckoutModalProps = {
  readonly tier: RewardTier | null;
  readonly publishableKey: string | null;
  readonly onClose: () => void;
};

export const RewardCheckoutModal = ({
  tier,
  publishableKey,
  onClose,
}: RewardCheckoutModalProps): React.ReactElement | null => {
  const lenisRef = useLenisRef();

  useEffect(() => {
    if (tier !== null) {
      document.body.style.overflow = "hidden";
      lenisRef.current?.stop();
    } else {
      document.body.style.overflow = "";
      lenisRef.current?.start();
    }
    return () => {
      document.body.style.overflow = "";
      lenisRef.current?.start();
    };
  }, [tier, lenisRef]);

  useEffect(() => {
    if (tier === null) return;
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [tier, onClose]);

  if (tier === null) return null;

  const panelStyle = {
    viewTransitionName: `reward-card-${tier.id}`,
  } as React.CSSProperties;

  return (
    // Regular div, NOT <dialog showModal()>, so it stays in the normal document
    // stacking context. showModal() promotes to the browser top-layer which has
    // its own coordinate system and breaks VT position measurement.
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reward-checkout-title"
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
    >
      {/* Backdrop — sibling so it doesn't affect panel's VT bounding box */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="dz-modal-backdrop absolute inset-0 bg-ink/60 backdrop-blur-sm"
      />

      <div
        style={panelStyle}
        className="relative flex max-h-[92dvh] w-full flex-col bg-paper sm:max-h-[90dvh] sm:w-[min(560px,calc(100vw-32px))] sm:border sm:border-ink"
      >
        <header className="flex items-start justify-between gap-4 border-b border-grey-200 px-6 py-5">
          <div>
            <p className="font-display text-[40px] leading-[0.88] tabular-nums text-ink">
              {formatGbp(tier.amountGbp)}
            </p>
            <h2
              id="reward-checkout-title"
              className="mt-2 font-sans text-[15px] leading-[1.35] text-grey-700"
            >
              {tier.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className="-mr-2 -mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center text-grey-500 transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
          >
            <svg
              viewBox="0 0 20 20"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="square"
              aria-hidden="true"
            >
              <path d="M5 5l10 10M15 5L5 15" />
            </svg>
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {publishableKey === null ? (
            <p className="border-l-2 border-amber-500 bg-amber-50 px-4 py-3 font-sans text-[14px] leading-relaxed text-amber-700">
              Stripe is not configured on this environment. Add{" "}
              <code className="font-mono text-[13px]">
                NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
              </code>{" "}
              and{" "}
              <code className="font-mono text-[13px]">STRIPE_SECRET_KEY</code>{" "}
              to <code className="font-mono text-[13px]">.env.local</code> and
              restart the dev server.
            </p>
          ) : (
            <StripeCheckout
              publishableKey={publishableKey}
              amountGbp={tier.amountGbp}
              rewardId={tier.id}
            />
          )}
        </div>
      </div>
    </div>
  );
};
