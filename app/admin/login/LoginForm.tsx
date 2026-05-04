"use client";

import { useActionState, useEffect } from "react";
import { useFormStatus } from "react-dom";
import { toast } from "sonner";
import { loginAction, type LoginState } from "@/app/actions/admin-auth";

const initialState: LoginState = { status: "idle" };

const SubmitArrow = (): React.ReactElement => {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      aria-label={pending ? "Signing in…" : "Sign in"}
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

export const LoginForm = (): React.ReactElement => {
  const [state, formAction] = useActionState<LoginState, FormData>(
    loginAction,
    initialState,
  );

  useEffect(() => {
    if (state.status === "error") {
      toast.error("Login failed", { description: state.message });
    }
  }, [state]);

  return (
    <form action={formAction} className="flex w-72">
      <label htmlFor="admin-password" className="sr-only">
        Password
      </label>
      <input
        id="admin-password"
        name="password"
        type="password"
        required
        autoFocus
        autoComplete="current-password"
        placeholder="Password"
        className="h-12 min-w-0 flex-1 border border-grey-300 border-r-0 bg-paper px-4 font-sans text-[16px] text-ink placeholder:text-grey-400 focus:border-ink focus:outline-none"
      />
      <SubmitArrow />
    </form>
  );
};
