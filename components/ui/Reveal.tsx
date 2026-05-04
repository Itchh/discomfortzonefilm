"use client";

import * as motion from "motion/react-client";
import type { ReactNode } from "react";

type RevealProps = {
  readonly children: ReactNode;
  readonly delay?: number;
  readonly y?: number;
  readonly className?: string;
  readonly once?: boolean;
};

export const Reveal = ({
  children,
  delay = 0,
  y = 24,
  className = "",
  once = true,
}: RevealProps): React.ReactElement => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once, margin: "-10% 0px -10% 0px" }}
    transition={{
      duration: 0.7,
      delay,
      ease: [0.22, 1, 0.36, 1],
    }}
    className={className}
  >
    {children}
  </motion.div>
);
