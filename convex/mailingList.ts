import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const subscribe = mutation({
  args: {
    email: v.string(),
    createdAt: v.number(),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("mailingList")
      .withIndex("by_email", (q) => q.eq("email", args.email))
      .first();
    if (existing !== null) return { id: existing._id, alreadySubscribed: true };
    const insertedId = await ctx.db.insert("mailingList", args);
    return { id: insertedId, alreadySubscribed: false };
  },
});

export const recent = query({
  args: { limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const limit = Math.min(args.limit ?? 50, 200);
    return await ctx.db
      .query("mailingList")
      .withIndex("by_created")
      .order("desc")
      .take(limit);
  },
});

export const all = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("mailingList")
      .withIndex("by_created")
      .order("desc")
      .collect();
  },
});
