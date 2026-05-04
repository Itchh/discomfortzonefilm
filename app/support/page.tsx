import { Container } from "@/components/ui/Container";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { SupportFlow } from "@/components/donation/SupportFlow";
import { PROJECT } from "@/lib/project";

export const metadata = {
  title: "Support",
  description: `Support ${PROJECT.title}, ${PROJECT.tagline}`,
};

export default function SupportPage(): React.ReactElement {
  const publishableKey =
    process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY &&
    process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY.length > 0
      ? process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
      : null;

  return (
    <>
      <Header variant="solid" />

      <main className="bg-paper pt-32 pb-32">
        <Container width="wide">
          <SupportFlow publishableKey={publishableKey} />
        </Container>
      </main>

      <Footer />
    </>
  );
}
