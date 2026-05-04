import type { NextRequest } from "next/server";
import { subscribeToMailingList } from "@/lib/mailingList";
import { sendNewsletterWelcome } from "@/lib/email";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      {
        code: "newsletter/invalid-body",
        message:
          "Request body could not be parsed as JSON. Operation: POST /api/newsletter.",
      },
      { status: 400 },
    );
  }

  if (
    typeof body !== "object" ||
    body === null ||
    typeof (body as Record<string, unknown>).email !== "string"
  ) {
    return Response.json(
      {
        code: "newsletter/missing-email",
        message:
          'Request body must include an "email" string field. Operation: POST /api/newsletter.',
      },
      { status: 400 },
    );
  }

  const email = ((body as Record<string, unknown>).email as string).trim().toLowerCase();

  if (!EMAIL_PATTERN.test(email)) {
    return Response.json(
      {
        code: "newsletter/invalid-email",
        message: `The value "${email}" is not a valid email address. Operation: POST /api/newsletter.`,
      },
      { status: 422 },
    );
  }

  const result = await subscribeToMailingList({ email, createdAt: Date.now() });

  if (!result.ok) {
    return Response.json(
      {
        code: "newsletter/storage-failed",
        message: `Failed to store newsletter subscription for email "${email}". Cause: ${result.message}`,
      },
      { status: 503 },
    );
  }

  if (!result.alreadySubscribed) {
    try {
      await sendNewsletterWelcome(email);
    } catch (cause) {
      console.error(
        `[newsletter] sendNewsletterWelcome failed for email "${email}".`,
        cause,
      );
    }
  }

  return Response.json({ ok: true, alreadySubscribed: result.alreadySubscribed });
}
