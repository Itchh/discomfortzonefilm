"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { toast } from "sonner";
import { subscribeAction } from "@/app/actions/mailing-list";

export type SubscribeState =
  | { readonly status: "idle" }
  | { readonly status: "success"; readonly email: string }
  | {
      readonly status: "error";
      readonly message: string;
      readonly attemptedEmail: string;
    };

const initialSubscribeState: SubscribeState = { status: "idle" };

const SubmitArrow = (): React.ReactElement => {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      aria-label={pending ? "Subscribing…" : "Subscribe to mailing list"}
      className="group/btn inline-flex h-12 w-12 shrink-0 items-center justify-center bg-ink text-paper transition-colors duration-[var(--duration-base)] ease-[var(--ease-premium)] hover:bg-amber-500 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-grey-300 disabled:text-grey-500"
    >
      <svg
        viewBox="0 0 20 20"
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="square"
        aria-hidden="true"
        className={`transition-transform duration-[var(--duration-base)] ease-[var(--ease-premium)] ${pending ? "translate-x-1 opacity-60" : "group-hover/btn:translate-x-1"}`}
      >
        <path d="M3 10h13M11 5l5 5-5 5" />
      </svg>
    </button>
  );
};

export const MailingListForm = (): React.ReactElement => {
  const [state, formAction] = useActionState<SubscribeState, FormData>(
    subscribeAction,
    initialSubscribeState,
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") {
      toast.success("You're on the list", {
        description: `We'll keep ${state.email} posted on the film.`,
      });
      formRef.current?.reset();
    } else if (state.status === "error") {
      toast.error("Subscription failed", { description: state.message });
    }
  }, [state]);

  return (
    <form ref={formRef} action={formAction} className="flex w-full">
      <label htmlFor="mailing-list-email" className="sr-only">
        Email address
      </label>
      <input
        id="mailing-list-email"
        name="email"
        type="email"
        required
        autoComplete="email"
        placeholder="your@email.com"
        className="h-12 min-w-0 flex-1 border border-grey-300 border-r-0 bg-paper px-4 font-sans text-[16px] text-ink placeholder:text-grey-400 focus:border-ink focus:outline-none"
      />
      <SubmitArrow />
    </form>
  );
};

export const MailingListFormSkeleton = (): React.ReactElement => (
  <div aria-hidden="true" className="flex w-full">
    <div className="h-12 flex-1 border border-grey-200 border-r-0 bg-grey-50" />
    <div className="h-12 w-12 shrink-0 bg-grey-200" />
  </div>
);
