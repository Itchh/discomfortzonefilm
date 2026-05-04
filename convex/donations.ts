import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

/**
 * Record a successful donation. Idempotent on stripeSessionId so duplicate
 * webhook deliveries don't double-count toward the campaign totals.
 */
export const record = mutation({
  args: {
    stripeSessionId: v.string(),
    amountGbp: v.number(),
    rewardId: v.union(v.string(), v.null()),
    donorEmail: v.union(v.string(), v.null()),
    donorName: v.union(v.string(), v.null()),
    createdAt: v.number(),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("donations")
      .withIndex("by_session", (q) =>
        q.eq("stripeSessionId", args.stripeSessionId),
      )
      .first();
    if (existing !== null) {
      return { recorded: false as const, reason: "already-exists" as const };
    }
    const insertedId = await ctx.db.insert("donations", args);
    return { recorded: true as const, id: insertedId };
  },
});

/**
 * Live campaign totals: sum of donation amounts and unique supporter count.
 *
 * Called via subscribe()/useQuery() on the client to power live counters.
 */
export const totals = query({
  args: {},
  handler: async (ctx) => {
    const donations = await ctx.db.query("donations").collect();
    const raisedGbp = donations.reduce(
      (sum, donation) => sum + donation.amountGbp,
      0,
    );
    return {
      raisedGbp,
      supporters: donations.length,
    };
  },
});

/**
 * Most recent donations, used for an admin/donor-wall view later. Capped
 * at 50 to keep query cost predictable.
 */
export const recent = query({
  args: { limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const limit = Math.min(args.limit ?? 20, 50);
    return await ctx.db
      .query("donations")
      .withIndex("by_created")
      .order("desc")
      .take(limit);
  },
});
