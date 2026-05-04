import { ConvexHttpClient } from "convex/browser";
import { anyApi } from "convex/server";
import { env } from "./env";

export type MailingListSubscription = {
  readonly email: string;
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

export type SubscribeResult =
  | { readonly ok: true; readonly alreadySubscribed: boolean }
  | { readonly ok: false; readonly reason: "convex-not-configured" | "convex-error"; readonly message: string };

export type Subscriber = {
  readonly _id: string;
  readonly email: string;
  readonly createdAt: number;
};

export const fetchAllSubscribers = async (): Promise<readonly Subscriber[]> => {
  const client = getClient();
  if (client === null) {
    console.warn(
      "[mailingList] Cannot fetch subscribers: NEXT_PUBLIC_CONVEX_URL is not set. Returning empty list.",
    );
    return [];
  }
  try {
    const result = (await client.query(anyApi.mailingList.all, {})) as
      | ReadonlyArray<Subscriber>
      | null
      | undefined;
    return result ?? [];
  } catch (error) {
    const cause = error instanceof Error ? error.message : String(error);
    console.error(
      `[mailingList] Failed to fetch subscribers from Convex query "mailingList.all": ${cause}`,
    );
    return [];
  }
};

export const subscribeToMailingList = async (
  subscription: MailingListSubscription,
): Promise<SubscribeResult> => {
  const client = getClient();
  if (client === null) {
    const message = `Mailing list subscription failed: NEXT_PUBLIC_CONVEX_URL is not set, so subscriber email "${subscription.email}" was not persisted. Add NEXT_PUBLIC_CONVEX_URL to .env.local (see .env.local.example).`;
    console.warn(`[mailingList] ${message}`);
    return { ok: false, reason: "convex-not-configured", message };
  }
  try {
    const result = (await client.mutation(anyApi.mailingList.subscribe, {
      ...subscription,
    })) as { id: string; alreadySubscribed: boolean };
    return { ok: true, alreadySubscribed: result.alreadySubscribed };
  } catch (error) {
    const cause = error instanceof Error ? error.message : String(error);
    const message = `Mailing list subscription failed for email "${subscription.email}" while calling Convex mutation "mailingList.subscribe": ${cause}`;
    console.error(`[mailingList] ${message}`);
    return { ok: false, reason: "convex-error", message };
  }
};
