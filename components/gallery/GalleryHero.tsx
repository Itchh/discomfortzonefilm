"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import type { GalleryItem } from "@/lib/gallery";

type GalleryHeroProps = {
  readonly item: GalleryItem;
  readonly direction: 1 | -1;
  readonly axis: "x" | "y";
};

const SLIDE_PX = 24;

export const GalleryHero = ({
  item,
  direction,
  axis,
}: GalleryHeroProps): React.ReactElement => (
  <AnimatePresence mode="wait" initial={false} custom={direction}>
    <motion.div
      key={item.id}
      custom={direction}
      initial={{ opacity: 0, [axis]: SLIDE_PX * direction }}
      animate={{ opacity: 1, [axis]: 0 }}
      exit={{ opacity: 0, [axis]: -SLIDE_PX * direction }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0"
    >
      <Image
        src={item.heroSrc}
        alt={item.alt}
        fill
        priority
        sizes="100vw"
        placeholder="blur"
        blurDataURL={item.lqip}
        className="object-cover object-center"
      />
    </motion.div>
  </AnimatePresence>
);
