import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { env } from "./env";

const COOKIE_NAME = "dz_admin_session";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

export const ADMIN_COOKIE_NAME = COOKIE_NAME;

const sign = (payload: string, secret: string): string =>
  createHmac("sha256", secret).update(payload).digest("hex");

export const isAdminConfigured = (): boolean => env.adminPassword() !== null;

export const checkAdminPassword = (candidate: string): boolean => {
  const expected = env.adminPassword();
  if (expected === null) return false;
  const candidateDigest = createHmac("sha256", "pw-check").update(candidate).digest();
  const expectedDigest = createHmac("sha256", "pw-check").update(expected).digest();
  return timingSafeEqual(candidateDigest, expectedDigest);
};

export const createAdminSessionToken = (): string => {
  const secret = env.adminPassword();
  if (secret === null) {
    throw new Error(
      "Admin session creation failed: ADMIN_PASSWORD env var is not set. Add ADMIN_PASSWORD to .env.local and restart `bun dev`.",
    );
  }
  const payload = String(Date.now());
  return `${payload}.${sign(payload, secret)}`;
};

export const verifyAdminSessionToken = (
  token: string | undefined,
): boolean => {
  if (typeof token !== "string" || token.length === 0) return false;
  const secret = env.adminPassword();
  if (secret === null) return false;

  const dotIndex = token.indexOf(".");
  if (dotIndex === -1) return false;
  const payload = token.slice(0, dotIndex);
  const providedSig = token.slice(dotIndex + 1);

  const issuedAt = Number(payload);
  if (!Number.isFinite(issuedAt)) return false;
  if (Date.now() - issuedAt > SESSION_TTL_MS) return false;

  const expectedSig = sign(payload, secret);
  if (providedSig.length !== expectedSig.length) return false;
  return timingSafeEqual(
    Buffer.from(providedSig, "hex"),
    Buffer.from(expectedSig, "hex"),
  );
};

export const adminCookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: SESSION_TTL_MS / 1000,
} as const;

export const requireAdmin = async (): Promise<void> => {
  const jar = await cookies();
  const token = jar.get(COOKIE_NAME)?.value;
  if (!verifyAdminSessionToken(token)) {
    redirect("/admin/login");
  }
};
