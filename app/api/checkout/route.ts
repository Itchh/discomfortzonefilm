import type { NextRequest } from "next/server";
import { stripeClient } from "@/lib/stripe";
import { env } from "@/lib/env";
import {
  validateDonation,
  unlockedTiersFor,
  findRewardById,
} from "@/lib/rewards";
import { gbpToPence } from "@/lib/format";
import { PROJECT } from "@/lib/project";

type CheckoutRequestBody = {
  readonly amountGbp: unknown;
  readonly rewardId: unknown;
};

export async function POST(request: NextRequest): Promise<Response> {
  let parsed: CheckoutRequestBody;
  try {
    parsed = (await request.json()) as CheckoutRequestBody;
  } catch (cause) {
    return Response.json(
      {
        code: "checkout/invalid-json",
        message: `Could not parse request body as JSON. Operation: POST /api/checkout. Cause: ${
          cause instanceof Error ? cause.message : "unknown error"
        }.`,
      },
      { status: 400 },
    );
  }

  const amountGbp =
    typeof parsed.amountGbp === "number" ? parsed.amountGbp : NaN;
  const rewardId =
    typeof parsed.rewardId === "string" && parsed.rewardId.length > 0
      ? parsed.rewardId
      : null;

  const validationError = validateDonation(amountGbp, rewardId);
  if (validationError !== null) {
    return Response.json(validationError, { status: 400 });
  }

  const reward = rewardId !== null ? findRewardById(rewardId) : null;
  const unlocked = unlockedTiersFor(amountGbp, rewardId);
  const unlockedIds = unlocked.map((tier) => tier.id).join(",");

  const productName =
    reward !== null
      ? `${PROJECT.title}: ${reward.title}`
      : `${PROJECT.title} donation`;

  try {
    const session = await stripeClient().checkout.sessions.create({
      ui_mode: "embedded_page",
      currency: "gbp",
      submit_type: "donate",
      mode: "payment",
      redirect_on_completion: "always",
      return_url: `${env.publicUrl()}/support/success?session_id={CHECKOUT_SESSION_ID}`,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "gbp",
            unit_amount: gbpToPence(amountGbp),
            product_data: {
              name: productName,
              description:
                reward !== null
                  ? reward.description
                  : `Donation to support ${PROJECT.title}.`,
            },
          },
        },
      ],
      metadata: {
        projectSlug: PROJECT.slug,
        donationGbp: String(amountGbp),
        rewardId: rewardId ?? "",
        unlockedTierIds: unlockedIds,
      },
      payment_intent_data: {
        description: `Donation to ${PROJECT.title}${
          reward !== null ? ` (${reward.title})` : ""
        }`,
        metadata: {
          projectSlug: PROJECT.slug,
          donationGbp: String(amountGbp),
          rewardId: rewardId ?? "",
        },
      },
    });

    if (typeof session.client_secret !== "string") {
      return Response.json(
        {
          code: "checkout/missing-client-secret",
          message: `Stripe returned a session with no client_secret. Operation: stripe.checkout.sessions.create. Session id: ${session.id}.`,
        },
        { status: 500 },
      );
    }

    return Response.json({
      clientSecret: session.client_secret,
      sessionId: session.id,
    });
  } catch (cause) {
    const message =
      cause instanceof Error ? cause.message : "unknown Stripe error";
    return Response.json(
      {
        code: "checkout/stripe-error",
        message: `Stripe rejected checkout session creation. Operation: stripe.checkout.sessions.create. Amount: £${amountGbp}. Reward: ${
          rewardId ?? "none"
        }. Cause: ${message}.`,
      },
      { status: 502 },
    );
  }
}
