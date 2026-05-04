"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  ADMIN_COOKIE_NAME,
  adminCookieOptions,
  checkAdminPassword,
  createAdminSessionToken,
  isAdminConfigured,
} from "@/lib/admin-auth";

export type LoginState =
  | { readonly status: "idle" }
  | { readonly status: "error"; readonly message: string };

export const loginAction = async (
  _prevState: LoginState,
  formData: FormData,
): Promise<LoginState> => {
  if (!isAdminConfigured()) {
    return {
      status: "error",
      message:
        "Admin login failed: ADMIN_PASSWORD is not configured on the server. Set ADMIN_PASSWORD in .env.local and restart the dev server.",
    };
  }

  const rawPassword = formData.get("password");
  const password = typeof rawPassword === "string" ? rawPassword : "";

  if (password.length === 0) {
    return {
      status: "error",
      message: "Admin login failed: password field was empty.",
    };
  }

  if (!checkAdminPassword(password)) {
    return {
      status: "error",
      message: "Admin login failed: incorrect password.",
    };
  }

  const token = createAdminSessionToken();
  const jar = await cookies();
  jar.set(ADMIN_COOKIE_NAME, token, adminCookieOptions);
  redirect("/admin/mailing-list");
};

export const logoutAction = async (): Promise<void> => {
  const jar = await cookies();
  jar.delete(ADMIN_COOKIE_NAME);
  redirect("/admin/login");
};
