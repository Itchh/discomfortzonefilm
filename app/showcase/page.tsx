import { Container } from "@/components/ui/Container";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Button, ButtonLink } from "@/components/ui/Button";
import { ProgressBar } from "@/components/donation/ProgressBar";
import { DonationWidget } from "@/components/donation/DonationWidget";
import { DonateChip } from "@/components/site/DonateChip";
import { RewardCard } from "@/components/donation/RewardCard";
import { Skeleton } from "@/components/ui/Skeleton";
import { SanityVideo } from "@/components/ui/SanityVideo";
import { CreditsList } from "@/components/site/CreditsList";
import { ProductionTimeline } from "@/components/site/ProductionTimeline";
import {
  MailingListForm,
  MailingListFormSkeleton,
} from "@/components/site/MailingListForm";
import { ToastDemoButtons } from "@/components/site/ToastDemoButtons";
import { REWARD_TIERS } from "@/lib/rewards";
import { PROJECT } from "@/lib/project";

export const metadata = {
  title: "Showcase",
  description: "Design system showcase for the Discomfort Zone site.",
  robots: { index: false, follow: false },
};

type Swatch = { name: string; hex: string; varName: string };

const greySwatches: readonly Swatch[] = [
  { name: "grey-50", hex: "#f7f7f7", varName: "--color-grey-50" },
  { name: "grey-100", hex: "#ededed", varName: "--color-grey-100" },
  { name: "grey-200", hex: "#d8d8d8", varName: "--color-grey-200" },
  { name: "grey-300", hex: "#b8b8b8", varName: "--color-grey-300" },
  { name: "grey-400", hex: "#8e8e8e", varName: "--color-grey-400" },
  { name: "grey-500", hex: "#6a6a6a", varName: "--color-grey-500" },
  { name: "grey-600", hex: "#4a4a4a", varName: "--color-grey-600" },
  { name: "grey-700", hex: "#2f2f2f", varName: "--color-grey-700" },
  { name: "grey-800", hex: "#1a1a1a", varName: "--color-grey-800" },
  { name: "ink", hex: "#0a0a0a", varName: "--color-ink" },
];

const amberSwatches: readonly Swatch[] = [
  { name: "amber-50", hex: "#fff7ed", varName: "--color-amber-50" },
  { name: "amber-100", hex: "#ffedd5", varName: "--color-amber-100" },
  { name: "amber-200", hex: "#fed7aa", varName: "--color-amber-200" },
  { name: "amber-300", hex: "#fdba74", varName: "--color-amber-300" },
  { name: "amber-400", hex: "#fb923c", varName: "--color-amber-400" },
  { name: "amber-500", hex: "#f97316", varName: "--color-amber-500" },
  { name: "amber-600", hex: "#ea580c", varName: "--color-amber-600" },
  { name: "amber-700", hex: "#c2410c", varName: "--color-amber-700" },
];

const typeScale = [
  { token: "96", label: "Display 96", className: "text-[96px] font-display" },
  { token: "80", label: "Display 80", className: "text-[80px] font-display" },
  { token: "64", label: "Display 64", className: "text-[64px] font-display" },
  { token: "48", label: "Display 48", className: "text-[48px] font-display" },
  { token: "32", label: "Display 32", className: "text-[32px] font-display" },
  { token: "24", label: "Sans 24", className: "text-[24px] font-sans" },
  { token: "20", label: "Sans 20", className: "text-[20px] font-sans" },
  { token: "16", label: "Sans 16 (body)", className: "text-[16px] font-sans" },
  { token: "12", label: "Sans 12 (caption)", className: "text-[12px] font-sans" },
] as const;

const spacingScale = [4, 8, 12, 16, 24, 32, 48, 64, 96] as const;

const sectionHeading = "font-sans text-[12px] uppercase tracking-[0.24em] text-grey-500";
const sectionTitle = "font-display mt-3 text-[48px] leading-[0.95] text-ink";

export default function ShowcasePage(): React.ReactElement {
  return (
    <>
      <Header variant="solid" />

      <main className="bg-paper pt-32 pb-16">
        <Container width="wide">
          <p className={sectionHeading}>Design system</p>
          <h1 className={sectionTitle}>Showcase</h1>
          <p className="mt-4 max-w-xl font-sans text-[16px] text-grey-600">
            Source of truth for every design token, primitive, and pattern in
            use across the site.
          </p>

          {/* COLOURS */}
          <section className="mt-24">
            <p className={sectionHeading}>Colour</p>
            <h2 className={sectionTitle}>Greys + paper</h2>
            <div className="mt-8 grid grid-cols-5 gap-2 sm:grid-cols-10">
              {greySwatches.map((swatch) => (
                <Swatch key={swatch.name} swatch={swatch} />
              ))}
            </div>
            <h2 className={`${sectionTitle} mt-12`}>Amber accent</h2>
            <div className="mt-8 grid grid-cols-4 gap-2 sm:grid-cols-8">
              {amberSwatches.map((swatch) => (
                <Swatch key={swatch.name} swatch={swatch} />
              ))}
            </div>
          </section>

          {/* TYPE */}
          <section className="mt-24">
            <p className={sectionHeading}>Typography</p>
            <h2 className={sectionTitle}>Type scale</h2>
            <p className="mt-4 font-sans text-[14px] text-grey-500">
              Display = Genos 700. Sans = DM Sans 400/500/700. All sizes are
              multiples of 4.
            </p>
            <ul className="mt-8 flex flex-col gap-6 border-t border-grey-200 pt-8">
              {typeScale.map((step) => (
                <li
                  key={step.token}
                  className="flex flex-col gap-2 border-b border-grey-100 pb-6 sm:flex-row sm:items-baseline sm:gap-8"
                >
                  <div className="flex shrink-0 items-baseline gap-3 font-sans text-[12px] uppercase tracking-[0.16em] text-grey-500 sm:w-32">
                    <span>{step.token}px</span>
                    <span>·</span>
                    <span>{step.label}</span>
                  </div>
                  <div className={step.className}>Discomfort Zone</div>
                </li>
              ))}
            </ul>
          </section>

          {/* SPACING */}
          <section className="mt-24">
            <p className={sectionHeading}>Spacing</p>
            <h2 className={sectionTitle}>4px base</h2>
            <ul className="mt-8 flex flex-col gap-3">
              {spacingScale.map((px) => (
                <li key={px} className="flex items-center gap-6">
                  <span className="w-12 font-sans text-[12px] uppercase tracking-[0.16em] text-grey-500">
                    {px}px
                  </span>
                  <span
                    aria-hidden
                    className="block h-3 bg-ink"
                    style={{ width: `${px}px` }}
                  />
                </li>
              ))}
            </ul>
          </section>

          {/* RADII */}
          <section className="mt-24">
            <p className={sectionHeading}>Radii</p>
            <h2 className={sectionTitle}>Sharp by default</h2>
            <div className="mt-8 flex gap-4">
              {[
                { name: "0px", className: "rounded-none" },
                { name: "4px (inputs)", className: "rounded-[4px]" },
                { name: "Pill", className: "rounded-full" },
              ].map((item) => (
                <div key={item.name} className="flex flex-col items-center gap-3">
                  <span
                    className={`block h-20 w-20 bg-ink ${item.className}`}
                  />
                  <span className="font-sans text-[12px] uppercase tracking-[0.16em] text-grey-500">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* BUTTONS */}
          <section className="mt-24">
            <p className={sectionHeading}>Buttons</p>
            <h2 className={sectionTitle}>Three variants, two sizes</h2>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="primary" disabled>
                Disabled
              </Button>
              <Button variant="primary" size="lg">
                Primary large
              </Button>
              <ButtonLink href="/support" variant="primary">
                Link button
              </ButtonLink>
            </div>
          </section>

          {/* PROGRESS */}
          <section className="mt-24">
            <p className={sectionHeading}>Progress bar</p>
            <h2 className={sectionTitle}>Three heights</h2>
            <div className="mt-8 flex flex-col gap-6">
              <ProgressBar raisedGbp={5000} goalGbp={20000} height="sm" />
              <ProgressBar raisedGbp={10000} goalGbp={20000} height="md" />
              <ProgressBar raisedGbp={15000} goalGbp={20000} height="lg" />
            </div>
          </section>

          {/* DONATION WIDGET */}
          <section className="mt-24">
            <p className={sectionHeading}>Donation widget</p>
            <h2 className={sectionTitle}>Two schemes</h2>
            <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div>
                <p className="mb-3 font-sans text-[12px] uppercase tracking-[0.16em] text-grey-500">
                  Dark (glass for video hero)
                </p>
                <div className="bg-ink p-2">
                  <DonationWidget
                    raisedGbp={PROJECT.snapshot.raisedGbp}
                    supporters={PROJECT.snapshot.supporters}
                    goalGbp={PROJECT.goalGbp}
                    scheme="dark"
                  />
                </div>
              </div>
              <div>
                <p className="mb-3 font-sans text-[12px] uppercase tracking-[0.16em] text-grey-500">
                  Light (paper for white pages)
                </p>
                <DonationWidget
                  raisedGbp={PROJECT.snapshot.raisedGbp}
                  supporters={PROJECT.snapshot.supporters}
                  goalGbp={PROJECT.goalGbp}
                  scheme="light"
                />
              </div>
            </div>
          </section>

          {/* DONATE CHIP */}
          <section className="mt-24">
            <p className={sectionHeading}>Donate chip</p>
            <h2 className={sectionTitle}>Persistent floating CTA</h2>
            <p className="mt-4 max-w-xl font-sans text-[14px] text-grey-500">
              Centered at the bottom of every page (24px gap from the viewport
              edge). Always visible from page load, links to{" "}
              <code className="font-mono text-grey-700">/support</code>.
            </p>
            <div className="mt-8 flex justify-center bg-grey-50 p-12">
              <DonateChip raisedGbp={PROJECT.snapshot.raisedGbp} goalGbp={PROJECT.goalGbp} inline />
            </div>
          </section>

          {/* REWARD CARDS */}
          <section className="mt-24">
            <p className={sectionHeading}>Reward cards</p>
            <h2 className={sectionTitle}>Wide stacked · subtle tilt on hover</h2>
            <div className="mt-8 flex flex-col gap-3">
              {REWARD_TIERS.slice(0, 4).map((tier) => (
                <RewardCard
                  key={tier.id}
                  tier={tier}
                  groupBadge={tier.groupId !== undefined ? "Pick one" : null}
                />
              ))}
            </div>
          </section>

          {/* CHECKOUT MODAL */}
          <section className="mt-24">
            <p className={sectionHeading}>Checkout modal</p>
            <h2 className={sectionTitle}>
              Card morphs into Stripe checkout
            </h2>
            <p className="mt-4 max-w-xl font-sans text-[14px] text-grey-500">
              Clicking a reward card opens a modal with the embedded Stripe
              checkout pre-filled with that reward&apos;s amount. Uses the
              View Transitions API to morph the card into the modal panel
              (falls back to fade in browsers that don&apos;t support it).
              Try it on{" "}
              <a
                href="/"
                className="text-ink underline decoration-grey-300 underline-offset-2 hover:decoration-ink"
              >
                /
              </a>{" "}
              or{" "}
              <a
                href="/project"
                className="text-ink underline decoration-grey-300 underline-offset-2 hover:decoration-ink"
              >
                /project
              </a>
              .
            </p>
            <p className="mt-4 max-w-xl font-sans text-[12px] uppercase tracking-[0.18em] text-grey-500">
              /support page is unchanged — it still uses the full compose +
              pay flow for users who want to set a custom amount.
            </p>
          </section>

          {/* SKELETONS */}
          <section className="mt-24">
            <p className={sectionHeading}>Skeletons</p>
            <h2 className={sectionTitle}>CLS-safe placeholders</h2>
            <div className="mt-8 max-w-md space-y-4">
              <Skeleton className="h-16" />
              <Skeleton className="h-2" />
              <Skeleton className="h-12" />
            </div>
          </section>

          {/* SANITY VIDEO */}
          <section className="mt-24">
            <p className={sectionHeading}>Video</p>
            <h2 className={sectionTitle}>SanityVideo (MP4 from CMS)</h2>
            <p className="mt-4 max-w-xl font-sans text-[14px] text-grey-500">
              Plays an MP4 uploaded in <code>/studio</code>. Native HTML5
              controls. Falls back to a placeholder when the CMS document
              hasn&apos;t been created yet, so the page never crashes.
            </p>
            <div className="mt-8 max-w-2xl">
              <SanityVideo
                video={null}
                missingLabel="Live preview unavailable in showcase — see the live page for the actual embed."
              />
            </div>
          </section>

          {/* CREDITS LIST */}
          <section className="mt-24">
            <p className={sectionHeading}>Credits list</p>
            <h2 className={sectionTitle}>Theatre · Film · Television</h2>
            <p className="mt-4 max-w-xl font-sans text-[14px] text-grey-500">
              Three columns; first three items per group are visible by
              default with a Show all toggle for longer lists.
            </p>
            <div className="mt-8">
              <CreditsList credits={PROJECT.creatorCredits} />
            </div>
          </section>

          {/* PRODUCTION TIMELINE */}
          <section className="mt-24">
            <p className={sectionHeading}>Production timeline</p>
            <h2 className={sectionTitle}>Horizontal scroll · vertical on mobile</h2>
            <p className="mt-4 max-w-xl font-sans text-[14px] text-grey-500">
              Orange pip = complete. Grey pip = upcoming. The current step
              gets an amber halo ring and a “We are here” label.
            </p>
            <div className="mt-8">
              <ProductionTimeline steps={PROJECT.timeline} />
            </div>
          </section>

          {/* MAILING LIST FORM */}
          <section className="mt-24">
            <p className={sectionHeading}>Mailing list</p>
            <h2 className={sectionTitle}>Inline subscribe form</h2>
            <p className="mt-4 max-w-xl font-sans text-[14px] text-grey-500">
              Native form posted to a server action. Convex stores the row;
              Sonner toast confirms. Skeleton matches final dimensions to
              avoid CLS during hydration.
            </p>

            <div className="mt-8 grid max-w-xl grid-cols-1 gap-8">
              <div>
                <p className="mb-3 font-sans text-[12px] uppercase tracking-[0.18em] text-grey-500">
                  Live form
                </p>
                <MailingListForm />
              </div>
              <div>
                <p className="mb-3 font-sans text-[12px] uppercase tracking-[0.18em] text-grey-500">
                  Loading skeleton
                </p>
                <MailingListFormSkeleton />
              </div>
            </div>
          </section>

          {/* TOAST */}
          <section className="mt-24">
            <p className={sectionHeading}>Toast</p>
            <h2 className={sectionTitle}>Sonner, restyled to ink/paper</h2>
            <p className="mt-4 max-w-xl font-sans text-[14px] text-grey-500">
              Bottom-right. Amber accent on success, ink accent on error.
              Tap a button to preview.
            </p>
            <div className="mt-8">
              <ToastDemoButtons />
            </div>
          </section>

          {/* COOKIE NOTICE */}
          <section className="mt-24">
            <p className={sectionHeading}>Cookie notice</p>
            <h2 className={sectionTitle}>
              Bottom-fixed strip, dismissed once persists
            </h2>
            <p className="mt-4 max-w-xl font-sans text-[14px] text-grey-500">
              Live banner is mounted in the root layout. To re-trigger it,
              clear the{" "}
              <code className="font-mono text-[12px]">
                dz-cookie-notice-dismissed
              </code>{" "}
              key from localStorage and reload. Full policy at{" "}
              <a
                href="/cookies"
                className="text-ink underline decoration-grey-300 underline-offset-2 hover:decoration-ink"
              >
                /cookies
              </a>
              .
            </p>
            <div className="mt-8 border border-grey-200 bg-grey-50 p-6">
              <p className="font-sans text-[12px] uppercase tracking-[0.18em] text-grey-500">
                Static preview
              </p>
              <div className="mt-4 border border-ink bg-paper px-5 py-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                  <p className="font-sans text-[13px] leading-relaxed text-grey-700">
                    We use a small number of essential cookies to keep this
                    site working (sign-in, payments). No tracking, no
                    advertising.{" "}
                    <span className="text-ink underline decoration-grey-300 underline-offset-2">
                      Read more
                    </span>
                    .
                  </p>
                  <span className="inline-flex h-10 shrink-0 items-center justify-center bg-ink px-5 font-sans text-[12px] uppercase tracking-[0.18em] text-paper">
                    Got it
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* GALLERY PREVIEW */}
          <section className="mt-24">
            <p className={sectionHeading}>Gallery</p>
            <h2 className={sectionTitle}>Full-bleed scroll gallery</h2>
            <p className="mt-4 max-w-xl font-sans text-[14px] text-grey-500">
              Fixed viewport. Wheel / arrow keys / touch step through the
              images while the thumb strip translates so the active thumb is
              centered. Caption sits bottom-left. Content is managed in the
              Sanity studio at <code>/studio</code>.
            </p>
            <div className="mt-8 flex flex-col gap-6 rounded-none bg-ink p-6 text-paper">
              <p className="max-w-[640px] font-sans text-[14px] leading-relaxed text-paper/85">
                Sample caption: a short line of context that updates as the
                viewer advances through the gallery.
              </p>
              <div className="relative w-full overflow-hidden">
                <div className="flex items-end" style={{ gap: "12px" }}>
                  {Array.from({ length: 7 }).map((_, index) => {
                    const isActive = index === 3;
                    return (
                      <div
                        key={index}
                        className="relative shrink-0"
                        style={{ width: 64, height: 64 }}
                      >
                        <div
                          className="absolute inset-0 bg-grey-700"
                          style={{ opacity: isActive ? 1 : 0.35 }}
                        />
                        {isActive && (
                          <div className="absolute inset-x-0 -bottom-2 h-px bg-amber-500" />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            <ButtonLink href="/gallery" variant="secondary" className="mt-6">
              Open live gallery →
            </ButtonLink>
          </section>
        </Container>
      </main>

      <Footer />
    </>
  );
}

const Swatch = ({ swatch }: { swatch: Swatch }): React.ReactElement => (
  <div className="flex flex-col gap-2">
    <div
      className="h-20 w-full border border-grey-200"
      style={{ backgroundColor: swatch.hex }}
    />
    <span className="font-sans text-[12px] text-ink">{swatch.name}</span>
    <span className="font-sans text-[10px] text-grey-500">{swatch.hex}</span>
  </div>
);
