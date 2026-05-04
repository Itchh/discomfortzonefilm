import type { ReactNode } from "react";

export { metadata, viewport } from "next-sanity/studio";

export const dynamic = "force-static";

export default function StudioRouteLayout({
  children,
}: {
  readonly children: ReactNode;
}): React.ReactElement {
  return <>{children}</>;
}
