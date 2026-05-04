"use client";

import { AnimatePresence, motion } from "motion/react";
import { unlockedTiersFor, REWARD_TIERS } from "@/lib/rewards";
import { formatGbp } from "@/lib/format";

type UnlockPreviewProps = {
  readonly amountGbp: number;
  readonly selectedRewardId: string | null;
};

export const UnlockPreview = ({
  amountGbp,
  selectedRewardId,
}: UnlockPreviewProps): React.ReactElement => {
  const unlocked = unlockedTiersFor(amountGbp, selectedRewardId);
  const exclusiveAvailable = REWARD_TIERS.some(
    (tier) =>
      tier.groupId !== undefined &&
      amountGbp >= tier.amountGbp &&
      tier.id !== selectedRewardId &&
      // user hasn't selected anything in this group
      !unlocked.some((u) => u.groupId === tier.groupId),
  );

  if (amountGbp <= 0 || unlocked.length === 0) {
    return (
      <div className="border border-dashed border-grey-300 bg-paper p-6">
        <p className="font-sans text-[14px] text-grey-500">
          Enter an amount or select a tier to see what your donation unlocks.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-amber-50 border border-amber-200 p-6">
      <p className="font-sans text-[12px] uppercase tracking-[0.16em] text-amber-700">
        Unlocks at {formatGbp(amountGbp)}
      </p>
      <ul className="mt-4 flex flex-col gap-3">
        <AnimatePresence mode="popLayout">
          {unlocked.map((tier) => (
            <motion.li
              key={tier.id}
              layout
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 8 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-baseline gap-3"
            >
              <span aria-hidden className="text-amber-600">
                ✓
              </span>
              <span className="font-sans text-[14px] text-ink">
                {tier.title}
              </span>
              <span className="ml-auto font-sans text-[12px] text-grey-500">
                {formatGbp(tier.amountGbp)}
              </span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {exclusiveAvailable ? (
        <p className="mt-4 border-t border-amber-200 pt-4 font-sans text-[12px] text-amber-700">
          Pick a £60 tier (5 prints or Online Q&A) to unlock it as well.
        </p>
      ) : null}
    </div>
  );
};
