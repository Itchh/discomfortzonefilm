import { logoutAction } from "@/app/actions/admin-auth";

export const LogoutButton = (): React.ReactElement => (
  <form action={logoutAction}>
    <button
      type="submit"
      className="inline-flex h-12 items-center justify-center border border-grey-300 bg-paper px-6 font-sans text-[14px] uppercase tracking-[0.18em] text-ink transition-colors duration-[var(--duration-base)] ease-[var(--ease-premium)] hover:bg-ink hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
    >
      Sign out
    </button>
  </form>
);
