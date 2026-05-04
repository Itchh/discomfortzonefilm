"use client";

import { useState, useCallback, useRef, useLayoutEffect } from "react";
import { motion } from "motion/react";
import type { DirectorCredits } from "@/lib/project";

const COLLAPSED_COUNT = 3;
const GAP_PX = 12; // gap-3

type CreditsListProps = {
  readonly credits: DirectorCredits;
};

const groups = [
  { key: "theatre", label: "Theatre" },
  { key: "film", label: "Film" },
  { key: "television", label: "Television" },
] as const;

type GroupKey = (typeof groups)[number]["key"];

const Group = ({
  label,
  items,
  expanded,
  onToggle,
}: {
  readonly label: string;
  readonly items: ReadonlyArray<string>;
  readonly expanded: boolean;
  readonly onToggle: () => void;
}): React.ReactElement => {
  const listRef = useRef<HTMLUListElement>(null);
  const [collapsedHeight, setCollapsedHeight] = useState<number | null>(null);
  const canExpand = items.length > COLLAPSED_COUNT;
  const hiddenCount = items.length - COLLAPSED_COUNT;

  // Measure the height of the first COLLAPSED_COUNT items once mounted
  useLayoutEffect(() => {
    if (!listRef.current) return;
    const lis = Array.from(listRef.current.querySelectorAll<HTMLElement>(":scope > li"));
    const visibleLis = lis.slice(0, COLLAPSED_COUNT);
    const height =
      visibleLis.reduce((sum, li) => sum + li.offsetHeight, 0) +
      (visibleLis.length - 1) * GAP_PX;
    setCollapsedHeight(height);
  }, []);

  return (
    <div className="border-t border-grey-200 pt-6">
      <p className="font-sans text-[12px] uppercase tracking-[0.24em] text-grey-500">
        {label}
      </p>

      {/* Single container — never unmounts, just clips height */}
      <motion.div
        className="mt-4 overflow-hidden"
        animate={{
          height: expanded || collapsedHeight === null ? "auto" : collapsedHeight,
        }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      >
        <ul ref={listRef} className="flex flex-col gap-3">
          {items.map((item) => (
            <li key={item}>
              <p className="font-sans text-[16px] leading-relaxed text-grey-800">
                {item}
              </p>
            </li>
          ))}
        </ul>
      </motion.div>

      {canExpand && (
        <button
          type="button"
          onClick={onToggle}
          className="mt-4 inline-flex items-center gap-2 border-b border-ink pb-1 font-sans text-[12px] uppercase tracking-[0.16em] text-ink transition-opacity duration-200 hover:opacity-70"
        >
          {expanded ? "Show less ↑" : `Show all ${items.length} ↓`}
          {!expanded && (
            <span className="sr-only">{hiddenCount} more hidden</span>
          )}
        </button>
      )}
    </div>
  );
};

export const CreditsList = ({
  credits,
}: CreditsListProps): React.ReactElement => {
  const [expanded, setExpanded] = useState<Record<GroupKey, boolean>>({
    theatre: false,
    film: false,
    television: false,
  });

  const toggle = useCallback(
    (key: GroupKey): void =>
      setExpanded((current) => ({ ...current, [key]: !current[key] })),
    [],
  );

  return (
    <div className="flex flex-col gap-8">
      {groups.map((group) => (
        <Group
          key={group.key}
          label={group.label}
          items={credits[group.key]}
          expanded={expanded[group.key]}
          onToggle={() => toggle(group.key)}
        />
      ))}
    </div>
  );
};
