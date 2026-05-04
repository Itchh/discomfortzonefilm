import type { ReactNode } from "react";

type ContainerProps = {
  readonly children: ReactNode;
  readonly className?: string;
  readonly width?: "narrow" | "default" | "wide";
};

const widthClasses = {
  narrow: "max-w-[760px]",
  default: "max-w-[1200px]",
  wide: "max-w-[1440px]",
} as const;

export const Container = ({
  children,
  className = "",
  width = "default",
}: ContainerProps): React.ReactElement => (
  <div
    className={`mx-auto w-full px-4 sm:px-6 lg:px-16 ${widthClasses[width]} ${className}`}
  >
    {children}
  </div>
);
