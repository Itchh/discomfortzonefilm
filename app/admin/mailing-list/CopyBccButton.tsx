"use client";

import { useState } from "react";
import { toast } from "sonner";

type CopyBccButtonProps = {
  readonly emails: ReadonlyArray<string>;
};

export const CopyBccButton = ({
  emails,
}: CopyBccButtonProps): React.ReactElement => {
  const [copying, setCopying] = useState(false);

  const handleCopy = async (): Promise<void> => {
    if (emails.length === 0) {
      toast.error("Nothing to copy", {
        description: "There are no subscribers yet.",
      });
      return;
    }
    setCopying(true);
    try {
      await navigator.clipboard.writeText(emails.join(", "));
      toast.success("Copied to clipboard", {
        description: `${emails.length} email${emails.length === 1 ? "" : "s"} ready to paste into BCC.`,
      });
    } catch (error) {
      const cause = error instanceof Error ? error.message : String(error);
      toast.error("Copy failed", {
        description: `Could not write to clipboard: ${cause}. Try using the table below to copy manually.`,
      });
    } finally {
      setCopying(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      disabled={copying || emails.length === 0}
      className="inline-flex h-12 items-center justify-center bg-ink px-6 font-sans text-[14px] uppercase tracking-[0.18em] text-paper transition-colors duration-[var(--duration-base)] ease-[var(--ease-premium)] hover:bg-amber-500 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-grey-300 disabled:text-grey-500"
    >
      {copying ? "Copying…" : "Copy all as BCC"}
    </button>
  );
};
