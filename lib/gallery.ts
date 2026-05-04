import { urlFor } from "@/sanity/lib/image";
import type { GalleryImageDoc } from "@/sanity/lib/queries";

export type GalleryItem = {
  readonly id: string;
  readonly alt: string;
  readonly caption: string | null;
  readonly heroSrc: string;
  readonly thumbSrc: string;
  readonly width: number;
  readonly height: number;
  readonly lqip: string;
};

const HERO_WIDTH = 2400;
const THUMB_SIZE = 240;

export const toGalleryItems = (
  docs: readonly GalleryImageDoc[],
): readonly GalleryItem[] =>
  docs.map((doc) => {
    const { width, height } = doc.image.asset.metadata.dimensions;
    return {
      id: doc._id,
      alt: doc.alt,
      caption: doc.caption,
      heroSrc: urlFor(doc.image)
        .width(HERO_WIDTH)
        .auto("format")
        .quality(85)
        .url(),
      thumbSrc: urlFor(doc.image)
        .width(THUMB_SIZE)
        .height(THUMB_SIZE)
        .fit("crop")
        .auto("format")
        .quality(70)
        .url(),
      width,
      height,
      lqip: doc.image.asset.metadata.lqip,
    };
  });
