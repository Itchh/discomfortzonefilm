import type { CSSProperties } from "react";

type SkeletonProps = {
  readonly className?: string;
  readonly style?: CSSProperties;
};

export const Skeleton = ({
  className = "",
  style,
}: SkeletonProps): React.ReactElement => (
  <div
    aria-hidden
    className={`animate-pulse bg-grey-100 ${className}`}
    style={style}
  />
);
