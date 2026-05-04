import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { stripeClient } from "@/lib/stripe";
import { findRewardById, unlockedTiersFor } from "@/lib/rewards";
import { formatGbp, penceToGbp } from "@/lib/format";
import { PROJECT } from "@/lib/project";

export const metadata = {
  title: "Thank you",
  description: "Your donation supports Discomfort Zone.",
  robots: { index: false, follow: false },
};

type SuccessPageProps = {
  readonly searchParams: Promise<{ readonly session_id?: string }>;
};

type SessionSummary = {
  readonly amountGbp: number;
  readonly donorName: string | null;
  readonly donorEmail: string | null;
  readonly reward: ReturnType<typeof findRewardById>;
  readonly unlocked: ReturnType<typeof unlockedTiersFor>;
  readonly paymentSucceeded: boolean;
  readonly sessionId: string;
};

const fetchSession = async (sessionId: string): Promise<SessionSummary | null> => {
  try {
    const session = await stripeClient().checkout.sessions.retrieve(sessionId);
    const amountGbp = penceToGbp(session.amount_total ?? 0);
    const rewardId =
      typeof session.metadata?.rewardId === "string" &&
      session.metadata.rewardId.length > 0
        ? session.metadata.rewardId
        : null;
    return {
      amountGbp,
      donorName: session.customer_details?.name ?? null,
      donorEmail: session.customer_details?.email ?? null,
      reward: rewardId !== null ? findRewardById(rewardId) : null,
      unlocked: unlockedTiersFor(amountGbp, rewardId),
      paymentSucceeded: session.payment_status === "paid",
      sessionId: session.id,
    };
  } catch (cause) {
    console.error(
      `[success-page] Failed to retrieve session ${sessionId}.`,
      cause,
    );
    return null;
  }
};

export default async function SuccessPage(
  props: SuccessPageProps,
): Promise<React.ReactElement> {
  const { session_id } = await props.searchParams;
  const summary =
    typeof session_id === "string" && session_id.length > 0
      ? await fetchSession(session_id)
      : null;

  return (
    <>
      <Header variant="solid" />

      <main className="bg-paper pt-32 pb-16">
        <Container width="narrow">
          {summary !== null && summary.paymentSucceeded ? (
            <>
              <Reveal>
                <p className="text-center font-sans text-[12px] uppercase tracking-[0.24em] text-amber-600">
                  Donation received
                </p>
              </Reveal>
              <Reveal delay={0.08}>
                <h1 className="font-display mt-6 text-center text-[80px] leading-[0.92] text-ink lg:text-[112px]">
                  Thank you.
                </h1>
              </Reveal>

              <Reveal delay={0.16}>
                <p className="mt-8 text-center font-sans text-[20px] leading-relaxed text-grey-700">
                  Your {formatGbp(summary.amountGbp)} donation supports{" "}
                  {PROJECT.title}.
                </p>
              </Reveal>

              {summary.reward !== null ? (
                <Reveal delay={0.24}>
                  <div
                    className="mx-auto mt-16 max-w-md border border-grey-200 bg-paper p-8"
                    style={{ boxShadow: "var(--shadow-widget)" }}
                  >
                    <p className="font-sans text-[12px] uppercase tracking-[0.16em] text-grey-500">
                      You selected
                    </p>
                    <p className="font-display mt-4 text-[40px] leading-none text-ink">
                      {formatGbp(summary.reward.amountGbp)}
                    </p>
                    <p className="mt-3 font-sans text-[18px] font-medium text-ink">
                      {summary.reward.title}
                    </p>
                    <p className="mt-3 font-sans text-[14px] leading-relaxed text-grey-600">
                      {summary.reward.description}
                    </p>
                  </div>
                </Reveal>
              ) : null}

              {summary.unlocked.length > 0 ? (
                <Reveal delay={0.32}>
                  <div className="mt-16">
                    <p className="font-sans text-[12px] uppercase tracking-[0.16em] text-grey-500">
                      You also unlocked
                    </p>
                    <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {summary.unlocked
                        .filter(
                          (tier) =>
                            summary.reward === null ||
                            tier.id !== summary.reward.id,
                        )
                        .map((tier) => (
                          <li
                            key={tier.id}
                            className="border border-grey-200 bg-paper p-4"
                          >
                            <p className="font-display text-[24px] leading-none text-ink">
                              {formatGbp(tier.amountGbp)}
                            </p>
                            <p className="mt-2 font-sans text-[14px] text-grey-700">
                              {tier.title}
                            </p>
                          </li>
                        ))}
                    </ul>
                  </div>
                </Reveal>
              ) : null}

              <Reveal delay={0.4}>
                <div className="mt-16 border-t border-grey-200 pt-12">
                  <p className="font-sans text-[12px] uppercase tracking-[0.16em] text-grey-500">
                    What happens next
                  </p>
                  <ol className="mt-6 flex flex-col gap-4 font-sans text-[16px] leading-relaxed text-grey-700">
                    <li>
                      1. We've sent a confirmation
                      {summary.donorEmail !== null
                        ? ` to ${summary.donorEmail}`
                        : ""}
                      .
                    </li>
                    <li>
                      2. We'll be in touch with production updates as the film
                      progresses.
                    </li>
                    <li>
                      3. Follow{" "}
                      <a
                        href={PROJECT.social.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border-b border-ink pb-0.5 text-ink transition-opacity hover:opacity-70"
                      >
                        @discomfortzonefilm
                      </a>{" "}
                      on Instagram and Facebook for behind-the-scenes posts.
                    </li>
                  </ol>
                </div>
              </Reveal>

              <Reveal delay={0.48}>
                <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:justify-between">
                  <ButtonLink href="/" variant="secondary">
                    ← Back to home
                  </ButtonLink>
                  <ButtonLink
                    href={PROJECT.social.instagram}
                    external
                    variant="primary"
                  >
                    Follow on Instagram
                  </ButtonLink>
                </div>
              </Reveal>

              <p className="mt-16 text-center font-sans text-[12px] text-grey-400">
                Reference: {summary.sessionId}
              </p>
            </>
          ) : summary !== null ? (
            <>
              <Reveal delay={0.16}>
                <p className="mt-8 text-center font-sans text-[18px] leading-relaxed text-grey-700">
                  Your payment wasn't completed and no charge was made. Please{" "}
                  <Link href="/support" className="text-ink underline">
                    try again
                  </Link>{" "}
                  or reach out at{" "}
                  <a
                    className="text-ink underline"
                    href={`mailto:${PROJECT.social.contactEmail}`}
                  >
                    {PROJECT.social.contactEmail}
                  </a>{" "}
                  if you need help.
                </p>
              </Reveal>
              <Reveal delay={0.24}>
                <div className="mt-12 flex justify-center">
                  <Link
                    href="/support"
                    className="font-sans text-[14px] uppercase tracking-[0.12em] text-ink underline"
                  >
                    ← Try again
                  </Link>
                </div>
              </Reveal>
            </>
          ) : (
            <>
              <Reveal delay={0.16}>
                <p className="mt-8 text-center font-sans text-[18px] leading-relaxed text-grey-700">
                  We couldn't verify your payment details. If you completed a
                  donation and don't see a confirmation email shortly, please
                  reach out at{" "}
                  <a
                    className="text-ink underline"
                    href={`mailto:${PROJECT.social.contactEmail}`}
                  >
                    {PROJECT.social.contactEmail}
                  </a>
                  .
                </p>
              </Reveal>
              <Reveal delay={0.24}>
                <div className="mt-12 flex justify-center">
                  <Link
                    href="/"
                    className="font-sans text-[14px] uppercase tracking-[0.12em] text-ink underline"
                  >
                    ← Back to home
                  </Link>
                </div>
              </Reveal>
            </>
          )}
        </Container>
      </main>

      <Footer />
    </>
  );
}
