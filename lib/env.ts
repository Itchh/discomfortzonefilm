/**
 * Typed env-var access. Throws descriptive errors at first read so failures
 * surface immediately rather than as opaque undefineds inside the Stripe SDK.
 */

type EnvKey =
  | "NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY"
  | "STRIPE_SECRET_KEY"
  | "STRIPE_WEBHOOK_SECRET"
  | "NEXT_PUBLIC_URL"
  | "GMAIL_USER"
  | "GMAIL_APP_PASSWORD"
  | "NEXT_PUBLIC_CONVEX_URL"
  | "CONVEX_DEPLOY_KEY"
  | "ADMIN_PASSWORD";

const readRequired = (key: EnvKey): string => {
  const value = process.env[key];
  if (typeof value !== "string" || value.length === 0) {
    throw new Error(
      `Missing required environment variable "${key}". Operation: env.read. Add it to .env.local (see .env.local.example for the full list).`,
    );
  }
  return value;
};

const readOptional = (key: EnvKey): string | null => {
  const value = process.env[key];
  if (typeof value !== "string" || value.length === 0) return null;
  return value;
};

export const env = {
  stripePublishableKey: (): string =>
    readRequired("NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY"),
  stripeSecretKey: (): string => readRequired("STRIPE_SECRET_KEY"),
  stripeWebhookSecret: (): string => readRequired("STRIPE_WEBHOOK_SECRET"),
  publicUrl: (): string =>
    readOptional("NEXT_PUBLIC_URL") ?? "http://localhost:3000",
  gmailUser: (): string | null => readOptional("GMAIL_USER"),
  gmailAppPassword: (): string | null => readOptional("GMAIL_APP_PASSWORD"),
  convexUrl: (): string | null => readOptional("NEXT_PUBLIC_CONVEX_URL"),
  adminPassword: (): string | null => readOptional("ADMIN_PASSWORD"),
} as const;
