import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

/**
 * One row per successful Stripe checkout.session.completed event.
 *
 *   - stripeSessionId is unique (used as an idempotency key by the webhook
 *     so duplicate Stripe deliveries don't double-count).
 *   - donor email/name are nullable because Stripe Embedded Checkout
 *     doesn't always collect them (depends on payment method).
 *   - createdAt is a Unix ms timestamp from the webhook handler.
 */
export default defineSchema({
  donations: defineTable({
    stripeSessionId: v.string(),
    amountGbp: v.number(),
    rewardId: v.union(v.string(), v.null()),
    donorEmail: v.union(v.string(), v.null()),
    donorName: v.union(v.string(), v.null()),
    createdAt: v.number(),
  })
    .index("by_session", ["stripeSessionId"])
    .index("by_created", ["createdAt"]),

  mailingList: defineTable({
    email: v.string(),
    createdAt: v.number(),
  })
    .index("by_email", ["email"])
    .index("by_created", ["createdAt"]),
});
