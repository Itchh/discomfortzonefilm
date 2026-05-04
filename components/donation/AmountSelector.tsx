"use client";

import { motion } from "motion/react";
import { REWARD_TIERS, isSoldOut, MAX_DONATION_GBP, MIN_DONATION_GBP } from "@/lib/rewards";
import { formatGbp } from "@/lib/format";

type AmountSelectorProps = {
  readonly amountGbp: number;
  readonly selectedRewardId: string | null;
  readonly onAmountChange: (value: number) => void;
  readonly onSelectReward: (id: string | null) => void;
};

export const AmountSelector = ({
  amountGbp,
  selectedRewardId,
  onAmountChange,
  onSelectReward,
}: AmountSelectorProps): React.ReactElement => {
  const handleAmountInput = (raw: string): void => {
    const parsed = Number.parseFloat(raw);
    if (Number.isFinite(parsed)) {
      const clamped = Math.min(
        MAX_DONATION_GBP,
        Math.max(0, Math.round(parsed)),
      );
      onAmountChange(clamped);
    } else {
      onAmountChange(0);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_220px] lg:items-start lg:gap-x-12">
      {/* Rewards — left on desktop, below on mobile */}
      <div>
        <p className="font-sans text-[12px] uppercase tracking-[0.16em] text-grey-500">
          Rewards
        </p>
        <ul className="mt-3 grid grid-cols-2 gap-2">
          {REWARD_TIERS.map((tier) => {
            const soldOut = isSoldOut(tier);
            const selected = selectedRewardId === tier.id;
            return (
              <li key={tier.id}>
                <button
                  type="button"
                  disabled={soldOut}
                  onClick={() => {
                    if (selected) {
                      onSelectReward(null);
                    } else {
                      onSelectReward(tier.id);
                      onAmountChange(Math.max(amountGbp, tier.amountGbp));
                    }
                  }}
                  className={`group flex w-full items-center justify-between gap-4 border p-4 text-left transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-40 ${
                    selected
                      ? "border-amber-500 bg-amber-50"
                      : "border-grey-200 hover:border-grey-400 hover:bg-grey-50"
                  }`}
                  aria-pressed={selected}
                >
                  <span className="flex items-center gap-4">
                    <motion.span
                      aria-hidden
                      animate={{
                        backgroundColor: selected
                          ? "var(--color-amber-500)"
                          : "transparent",
                        borderColor: selected
                          ? "var(--color-amber-500)"
                          : "var(--color-grey-300)",
                      }}
                      className="flex h-5 w-5 shrink-0 items-center justify-center border text-[11px] text-paper"
                    >
                      {selected ? "✓" : ""}
                    </motion.span>
                    <span>
                      <span className="block font-display text-[22px] leading-none text-ink">
                        {formatGbp(tier.amountGbp)}
                      </span>
                      <span className="mt-1 block font-sans text-[13px] text-grey-700">
                        {tier.title}
                      </span>
                    </span>
                  </span>
                  <span className="flex shrink-0 flex-col items-end gap-1 text-right">
                    {tier.limited !== undefined ? (
                      <span className="border border-amber-500 px-2 py-1 font-sans text-[10px] uppercase tracking-[0.12em] text-amber-700">
                        {soldOut
                          ? "Sold out"
                          : `${tier.limited.slotsRemaining} left`}
                      </span>
                    ) : null}
                    {tier.groupId !== undefined ? (
                      <span className="font-sans text-[10px] uppercase tracking-[0.12em] text-grey-500">
                        Pick one
                      </span>
                    ) : null}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Custom amount — right on desktop, above rewards on mobile */}
      <div className="order-first lg:order-none lg:sticky lg:top-32">
        <label
          htmlFor="amount-input"
          className="font-sans text-[12px] uppercase tracking-[0.16em] text-grey-500"
        >
          Custom amount
        </label>
        <div className="mt-3 flex items-center border border-ink bg-paper">
          <span className="px-4 font-display text-[40px] leading-none text-ink">£</span>
          <input
            id="amount-input"
            type="number"
            inputMode="numeric"
            min={MIN_DONATION_GBP}
            max={MAX_DONATION_GBP}
            value={amountGbp === 0 ? "" : amountGbp}
            onChange={(event) => handleAmountInput(event.target.value)}
            placeholder="50"
            className="w-full border-none bg-transparent py-4 pr-4 font-display text-[40px] leading-none text-ink outline-none [appearance:textfield] focus:outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          />
        </div>
        <p className="mt-3 font-sans text-[12px] text-grey-500">
          {formatGbp(MIN_DONATION_GBP)} minimum
        </p>
      </div>
    </div>
  );
};
