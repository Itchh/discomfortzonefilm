"use client";

import { useCallback } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
  EmbeddedCheckoutProvider,
  EmbeddedCheckout,
} from "@stripe/react-stripe-js";

type StripeCheckoutProps = {
  readonly publishableKey: string;
  readonly amountGbp: number;
  readonly rewardId: string | null;
};

const stripePromiseCache = new Map<string, ReturnType<typeof loadStripe>>();

const getStripePromise = (publishableKey: string): ReturnType<typeof loadStripe> => {
  const cached = stripePromiseCache.get(publishableKey);
  if (cached) return cached;
  const promise = loadStripe(publishableKey);
  stripePromiseCache.set(publishableKey, promise);
  return promise;
};

type CheckoutResponse = {
  readonly clientSecret?: string;
  readonly code?: string;
  readonly message?: string;
};

export const StripeCheckout = ({
  publishableKey,
  amountGbp,
  rewardId,
}: StripeCheckoutProps): React.ReactElement => {
  const fetchClientSecret = useCallback(async (): Promise<string> => {
    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amountGbp, rewardId }),
    });
    const payload = (await response.json()) as CheckoutResponse;
    if (!response.ok || typeof payload.clientSecret !== "string") {
      throw new Error(
        `Stripe checkout session creation failed. Operation: POST /api/checkout. Status: ${response.status}. Code: ${payload.code ?? "unknown"}. Message: ${payload.message ?? "no message"}.`,
      );
    }
    return payload.clientSecret;
  }, [amountGbp, rewardId]);

  return (
    <div id="stripe-checkout" className="bg-paper">
      <EmbeddedCheckoutProvider
        stripe={getStripePromise(publishableKey)}
        options={{ fetchClientSecret }}
      >
        <EmbeddedCheckout />
      </EmbeddedCheckoutProvider>
    </div>
  );
};
