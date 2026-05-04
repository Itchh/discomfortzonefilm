import type { NextRequest } from "next/server";
import type Stripe from "stripe";
import { stripeClient } from "@/lib/stripe";
import { env } from "@/lib/env";
import { recordDonation } from "@/lib/donations";
import { sendDonationConfirmation } from "@/lib/email";
import { findRewardById, unlockedTiersFor } from "@/lib/rewards";
import { penceToGbp } from "@/lib/format";

/**
 * Stripe webhook handler. Verifies the signature against
 * STRIPE_WEBHOOK_SECRET, then handles `checkout.session.completed` by
 * recording the donation to Convex and sending the confirmation email.
 *
 * Always returns 200 once the signature is verified, even if downstream
 * effects (Convex write, email) fail — Stripe retries on non-2xx, and
 * a successful payment must not be retried indefinitely.
 */
export async function POST(request: NextRequest): Promise<Response> {
  const signature = request.headers.get("stripe-signature");
  if (signature === null) {
    return new Response(
      JSON.stringify({
        code: "webhook/missing-signature",
        message:
          "Required header `stripe-signature` is missing. Operation: POST /api/webhook. The request will not be processed.",
      }),
      { status: 400, headers: { "Content-Type": "application/json" } },
    );
  }

  const rawBody = await request.text();
  let event: Stripe.Event;
  try {
    event = stripeClient().webhooks.constructEvent(
      rawBody,
      signature,
      env.stripeWebhookSecret(),
    );
  } catch (cause) {
    const message =
      cause instanceof Error ? cause.message : "unknown signature error";
    return new Response(
      JSON.stringify({
        code: "webhook/signature-verification-failed",
        message: `Stripe webhook signature verification failed. Operation: stripe.webhooks.constructEvent. Cause: ${message}.`,
      }),
      { status: 400, headers: { "Content-Type": "application/json" } },
    );
  }

  if (event.type !== "checkout.session.completed") {
    // Acknowledge other event types so Stripe stops retrying.
    return Response.json({ received: true, ignored: event.type });
  }

  const session = event.data.object as Stripe.Checkout.Session;
  const amountGbp = penceToGbp(session.amount_total ?? 0);
  const rewardId =
    typeof session.metadata?.rewardId === "string" &&
    session.metadata.rewardId.length > 0
      ? session.metadata.rewardId
      : null;
  const reward = rewardId !== null ? findRewardById(rewardId) : null;
  const unlocked = unlockedTiersFor(amountGbp, rewardId);
  const donorEmail = session.customer_details?.email ?? null;
  const donorName = session.customer_details?.name ?? null;

  // Side effects — never throw on failure. Log and return 200.
  try {
    await recordDonation({
      stripeSessionId: session.id,
      amountGbp,
      rewardId,
      donorEmail,
      donorName,
      createdAt: Date.now(),
    });
  } catch (cause) {
    console.error(
      `[webhook] recordDonation failed for session ${session.id}.`,
      cause,
    );
  }

  if (donorEmail !== null) {
    try {
      await sendDonationConfirmation({
        to: donorEmail,
        donorName,
        amountGbp,
        sessionId: session.id,
        reward:
          reward !== null
            ? {
                title: reward.title,
                description: reward.description,
                amountGbp: reward.amountGbp,
              }
            : null,
        unlockedTiers: unlocked.map((tier) => ({
          title: tier.title,
          description: tier.description,
          amountGbp: tier.amountGbp,
        })),
      });
    } catch (cause) {
      console.error(
        `[webhook] sendDonationConfirmation failed for session ${session.id}.`,
        cause,
      );
    }
  }

  return Response.json({ received: true });
}
