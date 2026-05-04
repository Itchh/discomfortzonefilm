import Image from "next/image";
import Link from "next/link";

export const GalleryLogo = (): React.ReactElement => (
  <Link
    href="/"
    aria-label="Back to Discomfort Zone home"
    className="inline-flex items-center transition-opacity duration-200 hover:opacity-60 focus-visible:opacity-60 focus-visible:outline-none"
  >
    <Image
      src="/logo-white.png"
      alt="Discomfort Zone"
      width={80}
      height={22}
      priority
      className="h-[14px] w-auto"
    />
  </Link>
);
