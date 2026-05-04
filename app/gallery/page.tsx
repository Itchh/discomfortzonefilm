import Link from "next/link";
import { GalleryClient } from "@/components/gallery/GalleryClient";
import { sanityClient } from "@/sanity/lib/client";
import { GALLERY_QUERY, type GalleryImageDoc } from "@/sanity/lib/queries";
import { toGalleryItems } from "@/lib/gallery";

export const revalidate = 60;

export default async function GalleryPage(): Promise<React.ReactElement> {
  const docs = await sanityClient.fetch<GalleryImageDoc[]>(GALLERY_QUERY);
  const items = toGalleryItems(docs);

  if (items.length === 0) {
    return (
      <main className="fixed inset-0 flex flex-col items-center justify-center gap-4 bg-ink px-4 text-center text-paper sm:px-6 lg:px-16">
        <p className="font-display text-[48px] uppercase">Gallery is empty</p>
        <p className="max-w-md font-sans text-[16px] text-paper/70">
          No gallery images have been published yet. Add some in the Sanity
          studio and they will appear here.
        </p>
        <Link
          href="/studio"
          className="font-sans text-[12px] uppercase tracking-[0.24em] text-amber-400 underline-offset-4 hover:underline"
        >
          Open studio →
        </Link>
      </main>
    );
  }

  return <GalleryClient items={items} />;
}
