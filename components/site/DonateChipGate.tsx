"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const EXCLUDED_PATHS = ["/studio", "/gallery"];

export const DonateChipGate = ({
  children,
}: {
  readonly children: ReactNode;
}): ReactNode => {
  const pathname = usePathname();
  if (EXCLUDED_PATHS.some((p) => pathname.startsWith(p))) return null;
  return children;
};
