"use client";

import * as motion from "motion/react-client";
import type { ComponentProps, ReactNode } from "react";
import Link from "next/link";

type Variant = "primary" | "secondary" | "ghost" | "amber";
type Size = "md" | "lg";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-ink text-paper hover:bg-grey-800 disabled:bg-grey-300 disabled:text-grey-500",
  secondary:
    "bg-paper text-ink border border-ink hover:bg-ink hover:text-paper disabled:opacity-40",
  ghost:
    "bg-transparent text-ink hover:bg-grey-100 disabled:opacity-40",
  amber:
    "bg-amber-500 text-ink hover:bg-amber-400 disabled:bg-grey-300 disabled:text-grey-500",
};

const sizeClasses: Record<Size, string> = {
  md: "h-12 px-6 text-[16px]",
  lg: "h-16 px-8 text-[20px]",
};

const baseClasses =
  "inline-flex items-center justify-center font-sans font-medium tracking-tight uppercase rounded-none transition-colors duration-[var(--duration-base)] ease-[var(--ease-premium)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed";

const motionProps = {
  whileHover: { y: -2 },
  whileTap: { scale: 0.98, y: 0 },
  transition: { type: "spring" as const, stiffness: 400, damping: 28 },
};

type ButtonProps = {
  readonly children: ReactNode;
  readonly variant?: Variant;
  readonly size?: Size;
  readonly fullWidth?: boolean;
  readonly className?: string;
} & Omit<ComponentProps<typeof motion.button>, "ref">;

export const Button = ({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  className = "",
  ...rest
}: ButtonProps): React.ReactElement => (
  <motion.button
    {...motionProps}
    {...rest}
    className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${
      fullWidth ? "w-full" : ""
    } ${className}`}
  >
    {children}
  </motion.button>
);

type ButtonLinkProps = {
  readonly children: ReactNode;
  readonly href: string;
  readonly variant?: Variant;
  readonly size?: Size;
  readonly fullWidth?: boolean;
  readonly className?: string;
  readonly external?: boolean;
};

export const ButtonLink = ({
  children,
  href,
  variant = "primary",
  size = "md",
  fullWidth = false,
  className = "",
  external = false,
}: ButtonLinkProps): React.ReactElement => {
  const composed = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${
    fullWidth ? "w-full" : ""
  } ${className}`;

  if (external) {
    return (
      <motion.a
        {...motionProps}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={composed}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <Link href={href} className="inline-flex">
      <motion.span {...motionProps} className={composed}>
        {children}
      </motion.span>
    </Link>
  );
};
