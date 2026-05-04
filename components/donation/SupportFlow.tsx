"use client";

import { motion, AnimatePresence } from "motion/react";
import { useMemo, useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { AmountSelector } from "./AmountSelector";
import { findRewardById, validateDonation } from "@/lib/rewards";
import { formatGbp } from "@/lib/format";
import { useLenisRef } from "@/lib/lenis-context";

// Stripe SDK is ~50KB gzipped — defer it until the user clicks "Continue to
// payment". ssr: false because the embedded checkout is a browser-only API.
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

type SupportFlowProps = {
  readonly publishableKey: string | null;
};

type Step = "compose" | "pay";

export const SupportFlow = ({
  publishableKey,
}: SupportFlowProps): React.ReactElement => {
  const searchParams = useSearchParams();
  const [amountGbp, setAmountGbp] = useState<number>(50);
  const [selectedRewardId, setSelectedRewardId] = useState<string | null>(null);
  const [step, setStep] = useState<Step>("compose");

  useEffect(() => {
    const rewardParam = searchParams.get("reward");
    if (rewardParam === null) return;
    const tier = findRewardById(rewardParam);
    if (tier === null) return;
    setSelectedRewardId(rewardParam);
    setAmountGbp((prev) => Math.max(prev, tier.amountGbp));
  }, [searchParams]);

  const validationError = useMemo(
    () => validateDonation(amountGbp, selectedRewardId),
    [amountGbp, selectedRewardId],
  );

  const selectedTier = selectedRewardId
    ? findRewardById(selectedRewardId)
    : null;

  const lenisRef = useLenisRef();

  const canContinue =
    validationError === null && amountGbp >= 1 && publishableKey !== null;

  const handleContinue = (): void => {
    if (!canContinue) return;
    setStep("pay");
    lenisRef.current?.scrollTo(0);
  };

  return (
    <div>
      <div>
        <AnimatePresence mode="wait">
          {step === "compose" ? (
            <motion.div
              key="compose"
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-sans text-[12px] uppercase tracking-[0.16em] text-grey-500">
                Step 1 · Choose your donation
              </p>
              <h2 className="font-display mt-3 text-[40px] leading-[1.0] text-ink">
                Pick an amount or a reward.
              </h2>
              <div className="mt-12">
                <AmountSelector
                  amountGbp={amountGbp}
                  selectedRewardId={selectedRewardId}
                  onAmountChange={setAmountGbp}
                  onSelectReward={setSelectedRewardId}
                />
              </div>

              {validationError !== null ? (
                <p
                  role="alert"
                  className="mt-6 border-l-2 border-amber-600 bg-amber-50 px-4 py-3 font-sans text-[14px] text-amber-700"
                >
                  {validationError.message}
                </p>
              ) : null}

              <div className="mt-12">
                <Button
                  size="lg"
                  fullWidth
                  disabled={!canContinue}
                  onClick={handleContinue}
                >
                  Continue to payment · {formatGbp(amountGbp)}
                </Button>
                {publishableKey === null ? (
                  <p className="mt-3 font-sans text-[12px] text-amber-700">
                    Stripe is not yet configured. Add NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY and STRIPE_SECRET_KEY to .env.local to enable payments.
                  </p>
                ) : null}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="pay"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 16 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                type="button"
                onClick={() => setStep("compose")}
                className="font-sans text-[12px] uppercase tracking-[0.16em] text-grey-500 transition-opacity hover:opacity-70"
              >
                ← Edit donation
              </button>
              <h2 className="font-display mt-6 text-[40px] leading-[1.0] text-ink">
                Step 2 · Payment
              </h2>
              <p className="mt-4 font-sans text-[16px] text-grey-700">
                Donating {formatGbp(amountGbp)}
                {selectedTier !== null ? ` for "${selectedTier.title}"` : ""}.
              </p>

              <div className="mt-8 border border-grey-200 p-2">
                {publishableKey !== null ? (
                  <StripeCheckout
                    publishableKey={publishableKey}
                    amountGbp={amountGbp}
                    rewardId={selectedRewardId}
                  />
                ) : (
                  <p className="p-8 font-sans text-[14px] text-amber-700">
                    Stripe not configured. Add keys to .env.local to mount the embedded checkout.
                  </p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
};
