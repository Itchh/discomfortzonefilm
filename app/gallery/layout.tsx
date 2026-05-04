import type { ReactNode } from "react";

export const metadata = {
  title: "Gallery",
  description: "Selected stills from the Discomfort Zone documentary.",
};

export default function GalleryLayout({
  children,
}: {
  readonly children: ReactNode;
}): React.ReactElement {
  return <div className="bg-ink text-paper">{children}</div>;
}
