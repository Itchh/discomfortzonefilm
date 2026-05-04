"use client";

import Link from "next/link";
import type { RewardTier } from "@/lib/rewards";
import { isSoldOut } from "@/lib/rewards";
import { TiltedCard } from "@/components/ui/TiltedCard";
import { formatGbp } from "@/lib/format";

type RewardCardProps = {
  readonly tier: RewardTier;
  readonly selected?: boolean;
  readonly onSelect?: (id: string) => void;
  readonly href?: string;
  /** Click handler that opens checkout in a modal. Renders the card as a
   *  button with link-style presentation (arrow icon, "Support this" CTA). */
  readonly onClick?: () => void;
  readonly groupBadge?: string | null;
  /** When true this card is the one currently morphing — it receives the
   *  viewTransitionName so the browser can match it to the modal panel. All
   *  other cards must NOT have a name or the browser creates extra VT layers. */
  readonly isTransitionSource?: boolean;
};

const ICON_CLASS =
  "h-4 w-4 transition-transform duration-[var(--duration-base)] ease-[var(--ease-premium)]";

const ArrowIcon = (): React.ReactElement => (
  <svg
    aria-hidden
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`${ICON_CLASS} group-hover:translate-x-1`}
  >
    <path d="M5 12h14m-6-6 6 6-6 6" />
  </svg>
);

const PlusIcon = (): React.ReactElement => (
  <svg
    aria-hidden
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    className={ICON_CLASS}
  >
    <path d="M5 12h14M12 5v14" />
  </svg>
);

const CheckIcon = (): React.ReactElement => (
  <svg
    aria-hidden
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={ICON_CLASS}
  >
    <path d="m5 12 4 4 10-10" />
  </svg>
);

const CardContent = ({
  tier,
  selected,
  soldOut,
  isSelectable,
  isLink,
  groupBadge,
  style,
}: {
  tier: RewardTier;
  selected: boolean;
  soldOut: boolean;
  isSelectable: boolean;
  isLink: boolean;
  groupBadge: string | null;
  style?: React.CSSProperties;
}): React.ReactElement => {
  const hasMeta = tier.limited !== undefined || groupBadge !== null;
  const hasFooter = isSelectable || isLink;

  const containerClasses = soldOut
    ? "border-grey-200 opacity-60"
    : selected
      ? "border-ink"
      : "border-grey-200 group-hover:border-ink";

  const ctaLabel = isSelectable
    ? selected
      ? "Selected"
      : "Select this tier"
    : "Support this";

  const ctaIcon = isSelectable ? (
    selected ? (
      <CheckIcon />
    ) : (
      <PlusIcon />
    )
  ) : (
    <ArrowIcon />
  );

  return (
    <article
      style={style}
      className={`group relative flex h-full flex-col border bg-paper transition-colors duration-[var(--duration-base)] ease-[var(--ease-premium)] ${containerClasses}`}
    >
      {/* Selected accent bar — like a marker on a film script */}
      {selected && !soldOut ? (
        <span
          aria-hidden
          className="absolute inset-y-0 left-0 w-[3px] bg-amber-500"
        />
      ) : null}

      {/* Metadata strip — only renders for limited or grouped tiers */}
      {hasMeta ? (
        <header className="flex items-center justify-between gap-4 border-b border-grey-100 px-6 py-3">
          {groupBadge !== null ? (
            <span className="font-sans text-[10px] uppercase tracking-[0.22em] text-grey-500">
              {groupBadge}
            </span>
          ) : (
            <span
              aria-hidden
              className="block h-px w-8 bg-grey-300"
            />
          )}
          {tier.limited !== undefined ? (
            <span
              className={`inline-flex items-center gap-2 border px-2 py-[3px] font-sans text-[10px] uppercase tracking-[0.22em] ${
                soldOut
                  ? "border-grey-300 text-grey-500"
                  : "border-amber-500 text-amber-700"
              }`}
            >
              {!soldOut ? (
                <span
                  aria-hidden
                  className="h-[5px] w-[5px] rounded-full bg-amber-500"
                />
              ) : null}
              {soldOut
                ? "Sold out"
                : `${tier.limited.slotsRemaining} of ${tier.limited.totalSlots} remaining`}
            </span>
          ) : null}
        </header>
      ) : null}

      {/* Price + title — the editorial statement */}
      <div className="px-6 pt-7 pb-6">
        <p
          className={`font-display text-[56px] leading-[0.88] tabular-nums text-ink sm:text-[64px] ${
            soldOut ? "line-through decoration-2 decoration-grey-400" : ""
          }`}
        >
          {formatGbp(tier.amountGbp)}
        </p>
        <h3 className="mt-4 max-w-xl font-sans text-[18px] font-normal leading-[1.3] text-ink">
          {tier.title}
        </h3>
      </div>

      {/* Inclusions — em-dash list, NYT op-ed feel */}
      <div className="flex-1 border-t border-grey-100">
        <ul className="flex flex-col gap-[8px] px-6 py-5">
          {tier.inclusions.map((item) => (
            <li
              key={item}
              className="flex gap-3 font-sans text-[13px] leading-[1.5] text-grey-600"
            >
              <span
                aria-hidden
                className="shrink-0 select-none pt-[1px] font-sans text-grey-400"
              >
                •
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Footer CTA band — single coherent action row, no floating elements */}
      {hasFooter ? (
        <footer
          className={`flex items-center justify-between gap-4 border-t border-grey-100 px-6 py-4 transition-colors duration-[var(--duration-base)] ease-[var(--ease-premium)] ${
            selected ? "bg-amber-50" : "bg-paper group-hover:bg-grey-50"
          }`}
        >
          <span
            className={`font-sans text-[11px] uppercase tracking-[0.22em] ${
              selected ? "text-amber-700" : "text-ink"
            }`}
          >
            {ctaLabel}
          </span>
          {isSelectable ? (
            <span
              aria-hidden
              className={`flex h-7 w-7 shrink-0 items-center justify-center border transition-colors duration-[var(--duration-base)] ease-[var(--ease-premium)] ${
                selected
                  ? "border-amber-500 bg-amber-500 text-paper"
                  : "border-grey-300 text-grey-700 group-hover:border-ink group-hover:text-ink"
              }`}
            >
              {ctaIcon}
            </span>
          ) : (
            <span
              aria-hidden
              className="shrink-0 text-ink"
            >
              {ctaIcon}
            </span>
          )}
        </footer>
      ) : null}
    </article>
  );
};

export const RewardCard = ({
  tier,
  selected = false,
  onSelect,
  href,
  onClick,
  groupBadge = null,
  isTransitionSource = false,
}: RewardCardProps): React.ReactElement => {
  const soldOut = isSoldOut(tier);
  const isSelectable = onSelect !== undefined && !soldOut;
  const isClickable = onClick !== undefined && !soldOut;
  const isLink = href !== undefined && !soldOut && !isClickable;

  // Only the card actively participating in a morph gets a viewTransitionName.
  // Giving all cards a name causes the browser to create separate VT layers for
  // every card, producing the "all cards fly" visual artifact.
  const transitionStyle =
    !soldOut && isTransitionSource
      ? ({ viewTransitionName: `reward-card-${tier.id}` } as React.CSSProperties)
      : undefined;

  if (isSelectable) {
    return (
      <button
        type="button"
        onClick={() => onSelect(tier.id)}
        className="block h-full w-full text-left"
        aria-pressed={selected}
      >
        <TiltedCard maxTiltDeg={2} liftPx={6} className="h-full">
          <CardContent
            tier={tier}
            selected={selected}
            soldOut={soldOut}
            isSelectable={isSelectable}
            isLink={false}
            groupBadge={groupBadge}
          />
        </TiltedCard>
      </button>
    );
  }

  if (isClickable) {
    // TiltedCard is intentionally omitted here — its will-change-transform /
    // preserve-3d creates a promoted GPU layer that prevents the View
    // Transitions snapshot from capturing the article correctly.
    // The morph animation replaces the tilt as the interaction effect.
    return (
      <button
        type="button"
        onClick={onClick}
        className="block h-full w-full text-left"
        aria-label={`Support with ${formatGbp(tier.amountGbp)} — ${tier.title}`}
      >
        <CardContent
          tier={tier}
          selected={selected}
          soldOut={soldOut}
          isSelectable={false}
          isLink={true}
          groupBadge={groupBadge}
          style={transitionStyle}
        />
      </button>
    );
  }

  if (isLink) {
    return (
      <Link href={href} className="block h-full w-full" style={transitionStyle}>
        <TiltedCard maxTiltDeg={2} liftPx={6} className="h-full">
          <CardContent
            tier={tier}
            selected={selected}
            soldOut={soldOut}
            isSelectable={false}
            isLink={true}
            groupBadge={groupBadge}
          />
        </TiltedCard>
      </Link>
    );
  }

  return (
    <TiltedCard maxTiltDeg={2} liftPx={6} className="h-full">
      <CardContent
        tier={tier}
        selected={selected}
        soldOut={soldOut}
        isSelectable={false}
        isLink={false}
        groupBadge={groupBadge}
      />
    </TiltedCard>
  );
};
