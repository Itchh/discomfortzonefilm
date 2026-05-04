"use client";

type GalleryCounterProps = {
  readonly current: number;
  readonly total: number;
};

const pad = (n: number): string => n.toString().padStart(2, "0");

export const GalleryCounter = ({
  current,
  total,
}: GalleryCounterProps): React.ReactElement => (
  <p
    aria-live="polite"
    className="font-sans text-[12px] uppercase tracking-[0.24em] text-paper/60 tabular-nums"
  >
    {pad(current)} / {pad(total)}
  </p>
);
