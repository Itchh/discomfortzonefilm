"use client";

import Image from "next/image";
import { useScroll, useTransform, motion } from "motion/react";

type HeroImageProps = {
  readonly src: string;
  readonly alt: string;
  readonly speed?: number;
};

/**
 * Full-bleed hero image with scroll parallax.
 * Must sit inside a parent that has `position: relative` and `overflow: hidden`.
 * The image container is scaled up slightly so there's room to translate
 * without revealing empty edges.
 */
export const HeroImage = ({
  src,
  alt,
  speed = 0.2,
}: HeroImageProps): React.ReactElement => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], ["0%", `${speed * 100}%`]);

  return (
    <motion.div
      style={{ y }}
      className="absolute inset-0 scale-110 will-change-transform"
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
    </motion.div>
  );
};
