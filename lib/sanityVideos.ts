import { sanityClient } from "@/sanity/lib/client";
import {
  SITE_VIDEO_BY_KEY_QUERY,
  type SiteVideoDoc,
} from "@/sanity/lib/queries";

export type SiteVideoKey = "trailer" | "fundraising";

export const fetchSiteVideo = async (
  key: SiteVideoKey,
): Promise<SiteVideoDoc | null> => {
  try {
    const result = await sanityClient.fetch<SiteVideoDoc | null>(
      SITE_VIDEO_BY_KEY_QUERY,
      { key },
    );
    return result ?? null;
  } catch (error) {
    const cause = error instanceof Error ? error.message : String(error);
    console.error(
      `[sanityVideos] Failed to fetch site video with key "${key}" from Sanity: ${cause}`,
    );
    return null;
  }
};
