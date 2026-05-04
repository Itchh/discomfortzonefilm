"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";

type Status = "idle" | "loading" | "done";

export const NewsletterSignUp = (): React.ReactElement => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    if (status === "loading") return;
    setStatus("loading");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        alreadySubscribed?: boolean;
        message?: string;
      };

      if (!res.ok) {
        toast.error("Something went wrong", {
          description:
            data.message ??
            `Failed to subscribe (status ${res.status}). Operation: POST /api/newsletter.`,
          classNames: { toast: "dz-toast" },
        });
        setStatus("idle");
        return;
      }

      if (data.alreadySubscribed === true) {
        toast.success("Already subscribed", {
          description: "This email is already on our list.",
          classNames: { toast: "dz-toast" },
        });
      } else {
        toast.success("You're in", {
          description: "We'll keep you in the loop on the film's journey.",
          classNames: { toast: "dz-toast" },
        });
      }

      setEmail("");
      setStatus("done");
    } catch (cause) {
      console.error("[newsletter] Subscription request failed.", cause);
      toast.error("Something went wrong", {
        description:
          "Could not reach the server. Please check your connection and try again.",
        classNames: { toast: "dz-toast" },
      });
      setStatus("idle");
    }
  };

  return (
    <div>
      <p className="font-sans text-[12px] tracking-[0.16em] uppercase text-grey-400">
        Follow the journey
      </p>
      <form
        onSubmit={handleSubmit}
        className="mt-3 flex flex-col gap-2 sm:flex-row"
      >
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          disabled={status === "loading"}
          aria-label="Email address"
          className="h-12 w-full min-w-0 border border-grey-600 bg-transparent px-4 font-sans text-[14px] text-paper placeholder:text-grey-500 focus:border-paper focus:outline-none disabled:opacity-50 sm:w-64"
        />
        <Button
          type="submit"
          variant="amber"
          size="md"
          disabled={status === "loading"}
          aria-label="Subscribe to newsletter"
        >
          {status === "loading" ? "Subscribing…" : "Subscribe"}
        </Button>
      </form>
    </div>
  );
};
