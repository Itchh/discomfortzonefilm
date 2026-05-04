import type { SiteVideoDoc } from "@/sanity/lib/queries";

type SanityVideoProps = {
  readonly video: SiteVideoDoc | null;
  readonly missingLabel?: string;
  readonly className?: string;
};

const FALLBACK_BASE_CLASS =
  "relative flex aspect-video w-full items-center justify-center border border-grey-200 bg-grey-50 text-center";

export const SanityVideo = ({
  video,
  missingLabel = "Video coming soon — upload it in /studio.",
  className = "",
}: SanityVideoProps): React.ReactElement => {
  if (video === null || video.videoUrl.length === 0) {
    return (
      <div className={`${FALLBACK_BASE_CLASS} ${className}`} role="img">
        <p className="px-6 font-sans text-[14px] text-grey-500">
          {missingLabel}
        </p>
      </div>
    );
  }

  return (
    <video
      src={video.videoUrl}
      poster={video.posterUrl ?? undefined}
      controls
      preload="metadata"
      playsInline
      aria-label={video.title}
      className={`block aspect-video w-full bg-ink ${className}`}
    >
      Your browser doesn&apos;t support the video tag.
    </video>
  );
};
