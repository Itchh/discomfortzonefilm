"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect } from "react";
import { formatGbp, formatNumber } from "@/lib/format";

type AnimatedNumberProps = {
  readonly value: number;
  readonly format?: "gbp" | "integer";
  readonly className?: string;
};

export const AnimatedNumber = ({
  value,
  format = "integer",
  className = "",
}: AnimatedNumberProps): React.ReactElement => {
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, {
    stiffness: 90,
    damping: 22,
    mass: 0.6,
  });
  const display = useTransform(spring, (current) => {
    const rounded = Math.round(current);
    return format === "gbp" ? formatGbp(rounded) : formatNumber(rounded);
  });

  useEffect(() => {
    motionValue.set(value);
  }, [motionValue, value]);

  return (
    <motion.span className={className}>{display}</motion.span>
  );
};
