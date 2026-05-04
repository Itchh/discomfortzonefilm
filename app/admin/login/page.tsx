import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import {
  ADMIN_COOKIE_NAME,
  isAdminConfigured,
  verifyAdminSessionToken,
} from "@/lib/admin-auth";
import { LoginForm } from "./LoginForm";

export const metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage(): Promise<React.ReactElement> {
  const jar = await cookies();
  const existing = jar.get(ADMIN_COOKIE_NAME)?.value;
  if (verifyAdminSessionToken(existing)) {
    redirect("/admin/mailing-list");
  }

  if (!isAdminConfigured()) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-grey-50 px-4 sm:px-6 lg:px-16">
        <p className="max-w-sm border border-amber-500 bg-amber-50 p-4 font-sans text-[13px] leading-relaxed text-grey-700">
          Admin sign-in is unavailable: the server has no{" "}
          <code className="font-mono text-[12px]">ADMIN_PASSWORD</code>{" "}
          configured. Add{" "}
          <code className="font-mono text-[12px]">
            ADMIN_PASSWORD=&lt;your-password&gt;
          </code>{" "}
          to <code className="font-mono text-[12px]">.env.local</code> and
          restart the dev server.
        </p>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-grey-50 px-4 sm:px-6 lg:px-16">
      <LoginForm />
    </main>
  );
}
