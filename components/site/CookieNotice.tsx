"use client";

import { useCallback, useSyncExternalStore } from "react";
import Link from "next/link";

const STORAGE_KEY = "dz-cookie-notice-dismissed";
const STORAGE_VALUE = "1";
const DISMISS_EVENT = "dz-cookie-notice-dismissed-change";

const subscribe = (onStoreChange: () => void): (() => void) => {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(DISMISS_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(DISMISS_EVENT, onStoreChange);
  };
};

const getSnapshot = (): boolean => {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === STORAGE_VALUE;
  } catch {
    return false;
  }
};

const getServerSnapshot = (): boolean => true;

export const CookieNotice = (): React.ReactElement | null => {
  const dismissed = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const handleDismiss = useCallback((): void => {
    try {
      window.localStorage.setItem(STORAGE_KEY, STORAGE_VALUE);
    } catch (error) {
      const cause = error instanceof Error ? error.message : String(error);
      console.warn(
        `[CookieNotice] Failed to persist dismissal in localStorage (key="${STORAGE_KEY}"): ${cause}. Banner will reappear on next page load.`,
      );
    }
    window.dispatchEvent(new Event(DISMISS_EVENT));
  }, []);

  if (dismissed) return null;

  return (
    <div
      role="region"
      aria-label="Cookie notice"
      className="fixed inset-x-4 bottom-4 z-40 mx-auto max-w-3xl border border-ink bg-paper px-5 py-4 shadow-[var(--shadow-widget)] md:inset-x-auto md:left-1/2 md:-translate-x-1/2"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <p className="font-sans text-[13px] leading-relaxed text-grey-700">
          We use a small number of essential cookies to keep this site working
          (sign-in, payments). No tracking, no advertising.{" "}
          <Link
            href="/cookies"
            className="text-ink underline decoration-grey-300 underline-offset-2 transition-colors hover:decoration-ink"
          >
            Read more
          </Link>
          .
        </p>
        <button
          type="button"
          onClick={handleDismiss}
          className="inline-flex h-10 shrink-0 items-center justify-center bg-ink px-5 font-sans text-[12px] uppercase tracking-[0.18em] text-paper transition-colors duration-[var(--duration-base)] ease-[var(--ease-premium)] hover:bg-amber-500 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
        >
          Got it
        </button>
      </div>
    </div>
  );
};
