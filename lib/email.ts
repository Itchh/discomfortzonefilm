import nodemailer from "nodemailer";
import type { Transporter } from "nodemailer";
import { render } from "@react-email/components";
import { env } from "./env";
import { PROJECT } from "./project";
import { DonationConfirmationEmail } from "@/emails/DonationConfirmation";
import { NewsletterWelcomeEmail } from "@/emails/NewsletterWelcome";

/**
 * Gmail SMTP transport via Nodemailer. Uses an App Password
 * (https://myaccount.google.com/apppasswords) so we never store the real
 * Google account password. Lazy: skips with a warning if creds are unset
 * so local dev keeps working without email setup.
 */

let cachedTransporter: Transporter | null = null;

const getTransporter = (): Transporter | null => {
  if (cachedTransporter !== null) return cachedTransporter;
  const user = env.gmailUser();
  const pass = env.gmailAppPassword();
  if (user === null || pass === null) return null;
  cachedTransporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });
  return cachedTransporter;
};

export type ConfirmationTier = {
  readonly title: string;
  readonly description: string;
  readonly amountGbp: number;
};

export type DonationConfirmationInput = {
  readonly to: string;
  readonly donorName: string | null;
  readonly amountGbp: number;
  readonly sessionId: string;
  readonly reward: ConfirmationTier | null;
  readonly unlockedTiers: readonly ConfirmationTier[];
};

export const sendDonationConfirmation = async (
  input: DonationConfirmationInput,
): Promise<void> => {
  const transporter = getTransporter();
  if (transporter === null) {
    console.warn(
      `[email] Gmail SMTP not configured (GMAIL_USER / GMAIL_APP_PASSWORD missing). Skipping confirmation email to ${input.to} for session ${input.sessionId}.`,
    );
    return;
  }

  const html = await render(
    DonationConfirmationEmail({
      donorName: input.donorName,
      amountGbp: input.amountGbp,
      sessionId: input.sessionId,
      reward: input.reward,
      unlockedTiers: input.unlockedTiers,
    }),
  );

  const text = await render(
    DonationConfirmationEmail({
      donorName: input.donorName,
      amountGbp: input.amountGbp,
      sessionId: input.sessionId,
      reward: input.reward,
      unlockedTiers: input.unlockedTiers,
    }),
    { plainText: true },
  );

  const fromUser = env.gmailUser();
  if (fromUser === null) return;

  await transporter.sendMail({
    from: `"${PROJECT.title}" <${fromUser}>`,
    to: input.to,
    bcc: PROJECT.social.contactEmail,
    replyTo: PROJECT.social.contactEmail,
    subject: `Thank you for supporting ${PROJECT.title}`,
    html,
    text,
  });
};

export const sendNewsletterWelcome = async (to: string): Promise<void> => {
  const transporter = getTransporter();
  if (transporter === null) {
    console.warn(
      `[email] Gmail SMTP not configured (GMAIL_USER / GMAIL_APP_PASSWORD missing). Skipping newsletter welcome email to ${to}.`,
    );
    return;
  }

  const html = await render(NewsletterWelcomeEmail());
  const text = await render(NewsletterWelcomeEmail(), { plainText: true });

  const fromUser = env.gmailUser();
  if (fromUser === null) return;

  await transporter.sendMail({
    from: `"${PROJECT.title}" <${fromUser}>`,
    to,
    replyTo: PROJECT.social.contactEmail,
    subject: `You're following the journey — ${PROJECT.title}`,
    html,
    text,
  });
};
