import Stripe from "stripe";
import { env } from "./env";

/**
 * Server-side Stripe client. Pinned to the API version locked in the brief
 * so behaviour is reproducible across deploys.
 */

let cachedClient: Stripe | null = null;

export const stripeClient = (): Stripe => {
  if (cachedClient !== null) return cachedClient;
  cachedClient = new Stripe(env.stripeSecretKey(), {
    apiVersion: "2026-04-22.dahlia",
    appInfo: {
      name: "discomfort-zone",
      version: "0.1.0",
    },
  });
  return cachedClient;
};
