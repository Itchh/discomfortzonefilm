import { Container } from "@/components/ui/Container";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Reveal } from "@/components/ui/Reveal";
import { HeroImage } from "@/components/ui/HeroImage";
import { SanityVideo } from "@/components/ui/SanityVideo";
import { CreditsList } from "@/components/site/CreditsList";
import { ProductionTimeline } from "@/components/site/ProductionTimeline";
import { MailingListForm } from "@/components/site/MailingListForm";
import { RewardGridCheckout } from "@/components/donation/RewardGridCheckout";
import { PROJECT } from "@/lib/project";
import { REWARD_TIERS } from "@/lib/rewards";
import { fetchSiteVideo } from "@/lib/sanityVideos";

export const metadata = {
  title: "Project",
  description: PROJECT.tagline,
};

export default async function ProjectPage(): Promise<React.ReactElement> {
  const [trailer, fundraising] = await Promise.all([
    fetchSiteVideo("trailer"),
    fetchSiteVideo("fundraising"),
  ]);
  const publishableKey =
    process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY &&
    process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY.length > 0
      ? process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
      : null;

  return (
    <>
      <Header variant="overlay" />

      {/* HERO */}
      <section className="relative h-[100svh] overflow-hidden bg-ink text-paper">
        <HeroImage src="/hero.jpg" alt="Ricky Banner" speed={0.15} />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/55 to-ink/15 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40 pointer-events-none" />

        <Container width="wide" className="relative flex h-[100svh] flex-col justify-end pt-32 pb-16">
          <Reveal>
            <p className="font-sans text-[12px] uppercase tracking-[0.24em] text-amber-400">
              {PROJECT.genre} · {PROJECT.scope} · Funding for {PROJECT.seekingFundingFor}
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-2xl font-sans text-[20px] leading-relaxed text-grey-200">
              {PROJECT.tagline}
            </p>
          </Reveal>
        </Container>
      </section>

      {/* STORY */}
      <section id="story" className="bg-paper py-32">
        <Container width="wide">
          <article className="prose-none mx-auto max-w-3xl">
              <Reveal>
                <p className="font-sans text-[12px] uppercase tracking-[0.24em] text-grey-500">
                  The story
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="font-display mt-6 text-[48px] leading-[1.0] text-ink lg:text-[64px]">
                  An observational documentary.
                </h2>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-10 font-sans text-[20px] leading-relaxed text-grey-800">
                  {PROJECT.description}
                </p>
              </Reveal>

              <Reveal delay={0.3}>
                <div className="mt-10">
                  <SanityVideo video={trailer} />
                </div>
              </Reveal>

              <Reveal delay={0.3}>
                <blockquote className="my-16 border-l-4 border-amber-500 pl-8">
                  <p className="font-sans text-[24px] font-semibold leading-[1.4] text-ink lg:text-[28px]">
                    &ldquo;{PROJECT.subjectQuote.text}&rdquo;
                  </p>
                  <cite className="mt-4 block font-sans text-[13px] uppercase not-italic tracking-[0.16em] text-grey-500">
                    {PROJECT.subjectQuote.attribution}
                  </cite>
                </blockquote>
              </Reveal>

              {/* Ricky's full first-person story */}
              <Reveal>
                <p className="font-sans text-[12px] uppercase tracking-[0.24em] text-grey-500">
                  In Ricky&apos;s own words
                </p>
              </Reveal>
              <div className="mt-6 flex flex-col gap-6">
                {PROJECT.subjectStory.map((paragraph, index) => (
                  <Reveal key={index} delay={0.05 * index}>
                    <p className="font-sans text-[18px] leading-relaxed text-grey-800">
                      {paragraph}
                    </p>
                  </Reveal>
                ))}
              </div>

              {/* Director */}
              <Reveal>
                <div className="mt-20 border-t border-grey-200 pt-16">
                  <p className="font-sans text-[12px] uppercase tracking-[0.24em] text-grey-500">
                    About the director
                  </p>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <h3 className="font-display mt-6 text-[40px] leading-[1.05] text-ink">
                  {PROJECT.creator}
                </h3>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-3 font-sans text-[14px] uppercase tracking-[0.16em] text-grey-500">
                  {PROJECT.creatorTraining}
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-6 font-sans text-[18px] leading-relaxed text-grey-800">
                  {PROJECT.creatorBio}
                </p>
              </Reveal>

              {/* Director credits */}
              <Reveal delay={0.3}>
                <div className="mt-12">
                  <p className="font-sans text-[12px] uppercase tracking-[0.24em] text-grey-500">
                    Selected credits
                  </p>
                  <div className="mt-8">
                    <CreditsList credits={PROJECT.creatorCredits} />
                  </div>
                </div>
              </Reveal>

              {/* Fundraising video */}
              <Reveal delay={0.2}>
                <div className="mt-20 border-t border-grey-200 pt-16">
                  <p className="font-sans text-[12px] uppercase tracking-[0.24em] text-grey-500">
                    Why we need you
                  </p>
                  <h3 className="font-display mt-6 text-[40px] leading-[1.05] text-ink">
                    {PROJECT.fundraisingVideo.title}
                  </h3>
                  <p className="mt-6 font-sans text-[18px] leading-relaxed text-grey-700">
                    {PROJECT.fundraisingVideo.description}
                  </p>
                  <div className="mt-10">
                    <SanityVideo video={fundraising} />
                  </div>
                </div>
              </Reveal>

              {/* Funding promise */}
              <Reveal delay={0.3}>
                <div className="mt-20 border-t border-grey-200 pt-16">
                  <p className="font-sans text-[12px] uppercase tracking-[0.24em] text-grey-500">
                    Funding promise
                  </p>
                  <p className="mt-6 font-sans text-[20px] leading-relaxed text-grey-800">
                    {PROJECT.fundingPromise}
                  </p>
                </div>
              </Reveal>
          </article>
        </Container>
      </section>

      {/* TIMELINE */}
      <section className="bg-grey-50 py-32">
        <Container width="wide">
          <Reveal>
            <p className="font-sans text-[12px] uppercase tracking-[0.24em] text-grey-500">
              Production timeline
            </p>
            <h2 className="font-display mt-3 text-[48px] leading-[0.95] text-ink lg:text-[64px]">
              Where we are.
            </h2>
            <p className="mt-6 max-w-xl font-sans text-[18px] leading-relaxed text-grey-700">
              From the first test shoots in late 2024 through to a finished
              film. The orange marks are behind us, the rest is on its way.
            </p>
          </Reveal>
          <div className="mt-16">
            <ProductionTimeline steps={PROJECT.timeline} />
          </div>
        </Container>
      </section>

      {/* ALL REWARDS */}
      <section className="bg-paper py-32">
        <Container width="wide">
          <Reveal>
            <p className="font-sans text-[12px] uppercase tracking-[0.24em] text-grey-500">
              Rewards
            </p>
            <h2 className="font-display mt-3 text-[64px] leading-[0.95] text-ink">
              Every tier
            </h2>
          </Reveal>
          <div className="mt-16">
            <RewardGridCheckout
              tiers={REWARD_TIERS}
              publishableKey={publishableKey}
            />
          </div>
        </Container>
      </section>

      {/* NEWSLETTER */}
      <section className="bg-grey-50 py-32">
        <Container width="wide">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1fr]">
            <Reveal>
              <p className="font-sans text-[12px] uppercase tracking-[0.24em] text-grey-500">
                Stay close
              </p>
              <h2 className="font-display mt-3 text-[48px] leading-[0.95] text-ink lg:text-[64px]">
                Stay in the loop.
              </h2>
              <p className="mt-6 font-sans text-[18px] leading-relaxed text-grey-700">
                Production milestones, behind-the-scenes notes from the cut,
                and an early heads-up when the film screens.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="flex h-full items-center">
                <MailingListForm />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <Footer />
    </>
  );
}
