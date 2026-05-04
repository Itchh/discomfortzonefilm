"use client";

import { useScroll, useTransform, motion } from "motion/react";
import { useRef, type ReactNode } from "react";

type ParallaxProps = {
  readonly children: ReactNode;
  readonly speed?: number;
  readonly className?: string;
};

export const Parallax = ({
  children,
  speed = 0.3,
  className = "",
}: ParallaxProps): React.ReactElement => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, -200 * speed]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
};
