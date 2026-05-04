import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Reveal } from "@/components/ui/Reveal";
import { HeroVideo } from "@/components/ui/HeroVideo";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ProgressBar } from "@/components/donation/ProgressBar";
import { RewardGridCheckout } from "@/components/donation/RewardGridCheckout";
import { PROJECT } from "@/lib/project";
import { REWARD_TIERS } from "@/lib/rewards";
import { fetchSiteVideo } from "@/lib/sanityVideos";
import { fetchCampaignTotals } from "@/lib/donations";

export default async function HomePage(): Promise<React.ReactElement> {
  const [trailer, totals] = await Promise.all([
    fetchSiteVideo("trailer"),
    fetchCampaignTotals().catch(() => null),
  ]);
  const raisedGbp = totals?.raisedGbp ?? PROJECT.snapshot.raisedGbp;
  const progress = Math.min(100, Math.round((raisedGbp / PROJECT.goalGbp) * 100));
  const publishableKey =
    process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY &&
    process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY.length > 0
      ? process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
      : null;

  return (
    <>
      <Header variant="overlay" />

      <HeroVideo video={trailer} scrollHintHref="#project-teaser">
        <Container
          width="wide"
          className="flex flex-1 flex-col justify-end pt-32 pb-24"
        >
          <Reveal delay={0.16}>
            <p className="mt-8 max-w-xl font-sans text-[20px] leading-relaxed text-grey-200">
              {PROJECT.tagline}
            </p>
          </Reveal>
          <Reveal delay={0.28}>
            <div className="mt-10 w-72">
              <AnimatedNumber
                value={raisedGbp}
                format="gbp"
                className="font-display text-[64px] leading-none text-paper"
              />
              <div className="mt-4">
                <ProgressBar raisedGbp={raisedGbp} goalGbp={PROJECT.goalGbp} height="sm" scheme="dark" />
              </div>
              <p className="mt-2 font-sans text-[12px] uppercase tracking-[0.16em] text-grey-500">
                raised · {progress}% of goal
              </p>
            </div>
          </Reveal>
        </Container>
      </HeroVideo>

      {/* PROJECT TEASER */}
      <section id="project-teaser" className="bg-paper py-32">
        <Container width="wide">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-[200px_1fr]">
            <Reveal>
              <p className="font-sans text-[12px] uppercase tracking-[0.24em] text-grey-500">
                The project
              </p>
            </Reveal>
            <div>
              <Reveal>
                <h2 className="font-display max-w-2xl text-[64px] leading-[0.95] text-ink lg:text-[80px]">
                  Trauma turned into a mission for men's mental health.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-10 max-w-2xl font-sans text-[20px] leading-relaxed text-grey-700">
                  {PROJECT.description}
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <Link
                  href="/project"
                  className="mt-10 inline-flex items-center gap-3 border-b border-ink pb-1 font-sans text-[16px] uppercase tracking-[0.12em] text-ink transition-opacity duration-200 hover:opacity-70"
                >
                  Read the full story <span aria-hidden>→</span>
                </Link>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* REWARDS PREVIEW */}
      <section className="bg-grey-50 py-32">
        <Container width="wide">
          <div className="mb-16 flex items-end justify-between">
            <Reveal>
              <div>
                <p className="font-sans text-[12px] uppercase tracking-[0.24em] text-grey-500">
                  Rewards
                </p>
                <h2 className="font-display mt-3 text-[64px] leading-[0.95] text-ink">
                  Support the film
                </h2>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                href="/support"
                className="hidden border-b border-ink pb-1 font-sans text-[14px] uppercase tracking-[0.12em] text-ink transition-opacity duration-200 hover:opacity-70 sm:inline-block"
              >
                See all rewards →
              </Link>
            </Reveal>
          </div>
          <RewardGridCheckout
            tiers={REWARD_TIERS}
            publishableKey={publishableKey}
          />
        </Container>
      </section>

      <Footer />
    </>
  );
}
