import { Container } from "@/components/ui/Container";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PROJECT } from "@/lib/project";

export const metadata = {
  title: "Cookie policy",
  description:
    "How Discomfort Zone uses cookies. Essential cookies only — no analytics, no advertising.",
};

const SECTION_HEADING =
  "font-display mt-12 text-[28px] leading-[1] text-ink";
const PARAGRAPH =
  "mt-4 font-sans text-[16px] leading-relaxed text-grey-700";

export default function CookiePolicyPage(): React.ReactElement {
  return (
    <>
      <Header variant="solid" />
      <main className="bg-paper pt-32 pb-24">
        <Container width="wide">
          <p className="font-sans text-[12px] uppercase tracking-[0.24em] text-grey-500">
            Legal
          </p>
          <h1 className="font-display mt-3 text-[64px] leading-[0.95] text-ink lg:text-[80px]">
            Cookie policy
          </h1>
          <p className="mt-6 max-w-2xl font-sans text-[18px] leading-relaxed text-grey-700">
            We use a small number of cookies to make this site work. We
            don&apos;t use cookies for analytics, advertising, or third-party
            tracking.
          </p>

          <section className="max-w-3xl">
            <h2 className={SECTION_HEADING}>What we use</h2>
            <p className={PARAGRAPH}>
              When you sign in to admin pages, we set one cookie so you stay
              signed in for a week. When you donate, Stripe sets cookies to
              process the payment securely. The donation totals on the project
              page are powered by Convex, which uses session storage to keep
              them live. That&apos;s it — nothing for tracking or advertising.
            </p>

            <h2 className={SECTION_HEADING}>What we don&apos;t use</h2>
            <p className={PARAGRAPH}>
              No Google Analytics, no Facebook Pixel, no advertising cookies,
              no third-party tracking. If we ever add analytics, we&apos;ll
              update this page and ask for your consent first.
            </p>

            <h2 className={SECTION_HEADING}>Managing cookies</h2>
            <p className={PARAGRAPH}>
              You can clear cookies any time through your browser settings.
              Doing so will sign you out of admin and reset the cookie notice
              on this site.
            </p>

            <h2 className={SECTION_HEADING}>Questions</h2>
            <p className={PARAGRAPH}>
              Email{" "}
              <a
                href={`mailto:${PROJECT.social.contactEmail}`}
                className="text-ink underline decoration-grey-300 underline-offset-2 transition-colors hover:decoration-ink"
              >
                {PROJECT.social.contactEmail}
              </a>
              .
            </p>

            <p className="mt-12 font-sans text-[12px] uppercase tracking-[0.18em] text-grey-500">
              Last updated: May 2026
            </p>
          </section>
        </Container>
      </main>
      <Footer />
    </>
  );
}
