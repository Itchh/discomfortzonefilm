"use client";

import { AnimatePresence, motion } from "motion/react";

type GalleryCaptionProps = {
  readonly caption: string | null;
  readonly itemId: string;
  readonly direction: 1 | -1;
};

export const GalleryCaption = ({
  caption,
  itemId,
  direction,
}: GalleryCaptionProps): React.ReactElement | null => {
  if (!caption) return null;
  return (
    <AnimatePresence mode="wait" initial={false} custom={direction}>
      <motion.p
        key={itemId}
        custom={direction}
        initial={{ opacity: 0, y: 10 * direction }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 * direction }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-[640px] font-sans text-[14px] leading-relaxed text-paper/85"
      >
        {caption}
      </motion.p>
    </AnimatePresence>
  );
};
