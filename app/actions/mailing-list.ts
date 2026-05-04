"use server";

import { subscribeToMailingList } from "@/lib/mailingList";
import type { SubscribeState } from "@/components/site/MailingListForm";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const subscribeAction = async (
  _prevState: SubscribeState,
  formData: FormData,
): Promise<SubscribeState> => {
  const rawEmail = formData.get("email");
  const email = typeof rawEmail === "string" ? rawEmail.trim() : "";

  if (email.length === 0) {
    return {
      status: "error",
      message: "Mailing list subscription failed: email field was empty.",
      attemptedEmail: "",
    };
  }

  if (!EMAIL_PATTERN.test(email)) {
    return {
      status: "error",
      message: `That doesn't look like a valid email address. Got "${email}".`,
      attemptedEmail: email,
    };
  }

  const result = await subscribeToMailingList({
    email,
    createdAt: Date.now(),
  });

  if (!result.ok) {
    return {
      status: "error",
      message: result.message,
      attemptedEmail: email,
    };
  }

  return { status: "success", email };
};
