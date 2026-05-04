"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import type { ReactNode, MouseEvent } from "react";

/**
 * 3D tilt-on-hover card. Adapted from reactbits.dev/components/tilted-card.
 * Tilt follows cursor position with spring physics. The card itself stays
 * sharp-edged; the parent decides padding, border, and content.
 */

type TiltedCardProps = {
  readonly children: ReactNode;
  readonly className?: string;
  readonly maxTiltDeg?: number;
  readonly liftPx?: number;
};

export const TiltedCard = ({
  children,
  className = "",
  maxTiltDeg = 8,
  liftPx = 6,
}: TiltedCardProps): React.ReactElement => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 22, mass: 0.6 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const rotateX = useTransform(springY, [-0.5, 0.5], [maxTiltDeg, -maxTiltDeg]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-maxTiltDeg, maxTiltDeg]);
  const lift = useTransform(springY, [0.5, -0.5], [0, -liftPx]);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>): void => {
    const rect = event.currentTarget.getBoundingClientRect();
    const offsetX = (event.clientX - rect.left) / rect.width - 0.5;
    const offsetY = (event.clientY - rect.top) / rect.height - 0.5;
    x.set(offsetX);
    y.set(offsetY);
  };

  const handleMouseLeave = (): void => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        y: lift,
        transformStyle: "preserve-3d",
        transformPerspective: 1000,
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
};
