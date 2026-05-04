import type { NextRequest } from "next/server";
import { stripeClient } from "@/lib/stripe";
import { findRewardById, unlockedTiersFor } from "@/lib/rewards";
import { penceToGbp } from "@/lib/format";

export async function GET(request: NextRequest): Promise<Response> {
  const sessionId = request.nextUrl.searchParams.get("session_id");
  if (sessionId === null || sessionId.length === 0) {
    return Response.json(
      {
        code: "session/missing-id",
        message:
          "Required query parameter `session_id` is missing. Operation: GET /api/session.",
      },
      { status: 400 },
    );
  }

  try {
    const session = await stripeClient().checkout.sessions.retrieve(sessionId);
    const amountTotalPence = session.amount_total ?? 0;
    const amountGbp = penceToGbp(amountTotalPence);
    const rewardId =
      typeof session.metadata?.rewardId === "string" &&
      session.metadata.rewardId.length > 0
        ? session.metadata.rewardId
        : null;
    const reward = rewardId !== null ? findRewardById(rewardId) : null;
    const unlocked = unlockedTiersFor(amountGbp, rewardId);

    return Response.json({
      sessionId: session.id,
      paymentStatus: session.payment_status,
      amountGbp,
      donorEmail: session.customer_details?.email ?? null,
      donorName: session.customer_details?.name ?? null,
      reward:
        reward !== null
          ? {
              id: reward.id,
              title: reward.title,
              amountGbp: reward.amountGbp,
              description: reward.description,
            }
          : null,
      unlockedTiers: unlocked.map((tier) => ({
        id: tier.id,
        title: tier.title,
        amountGbp: tier.amountGbp,
        description: tier.description,
      })),
    });
  } catch (cause) {
    const message =
      cause instanceof Error ? cause.message : "unknown Stripe error";
    return Response.json(
      {
        code: "session/retrieve-failed",
        message: `Could not retrieve Stripe session "${sessionId}". Operation: stripe.checkout.sessions.retrieve. Cause: ${message}.`,
      },
      { status: 502 },
    );
  }
}
