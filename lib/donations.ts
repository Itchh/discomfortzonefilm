import { ConvexHttpClient } from "convex/browser";
import { anyApi } from "convex/server";
import { env } from "./env";

/**
 * Donation record persisted to Convex. Lives in this server-only module so
 * the webhook can write donations without each call site duplicating the
 * "is Convex configured?" guard.
 */
export type DonationRecord = {
  readonly stripeSessionId: string;
  readonly amountGbp: number;
  readonly rewardId: string | null;
  readonly donorEmail: string | null;
  readonly donorName: string | null;
  readonly createdAt: number;
};

let cachedClient: ConvexHttpClient | null = null;

const getClient = (): ConvexHttpClient | null => {
  if (cachedClient !== null) return cachedClient;
  const url = env.convexUrl();
  if (url === null) return null;
  cachedClient = new ConvexHttpClient(url);
  return cachedClient;
};

/**
 * Record a donation. No-ops with a warning when Convex is not configured —
 * useful locally before `bunx convex dev` has been run.
 */
export const recordDonation = async (
  record: DonationRecord,
): Promise<void> => {
  const client = getClient();
  if (client === null) {
    console.warn(
      `[donations] Convex not configured (NEXT_PUBLIC_CONVEX_URL is not set). Skipping recordDonation for stripeSessionId=${record.stripeSessionId}.`,
    );
    return;
  }
  // anyApi avoids requiring the typed _generated/api codegen at build time.
  // Once `bunx convex dev` has run, the typed client is also available;
  // anyApi works either way at the cost of dropping function-arg type
  // checking — args are still validated in convex/donations.ts at runtime.
  await client.mutation(anyApi.donations.record, { ...record });
};

export type CampaignTotals = {
  readonly raisedGbp: number;
  readonly supporters: number;
};

export const fetchCampaignTotals = async (): Promise<CampaignTotals | null> => {
  const client = getClient();
  if (client === null) return null;
  const result = (await client.query(anyApi.donations.totals, {})) as
    | CampaignTotals
    | null
    | undefined;
  return result ?? null;
};
