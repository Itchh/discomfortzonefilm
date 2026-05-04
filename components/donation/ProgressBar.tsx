"use client";

import { motion } from "motion/react";

type ProgressBarProps = {
  readonly raisedGbp: number;
  readonly goalGbp: number;
  readonly height?: "sm" | "md" | "lg" | "xl";
  readonly scheme?: "light" | "dark";
};

const heightClasses = {
  sm: "h-1",
  md: "h-2",
  lg: "h-3",
  xl: "h-3.5",
} as const;

const trackClasses = {
  light: "bg-grey-100",
  dark: "bg-white/10",
} as const;

export const ProgressBar = ({
  raisedGbp,
  goalGbp,
  height = "md",
  scheme = "light",
}: ProgressBarProps): React.ReactElement => {
  const progress = Math.min(100, Math.max(0, (raisedGbp / goalGbp) * 100));
  return (
    <div
      className={`w-full overflow-hidden ${heightClasses[height]} ${trackClasses[scheme]}`}
    >
      <motion.div
        className="h-full bg-amber-500"
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      />
    </div>
  );
};
