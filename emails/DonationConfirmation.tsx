import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import { PROJECT } from "@/lib/project";
import { formatGbp } from "@/lib/format";
import type { ConfirmationTier } from "@/lib/email";

type DonationConfirmationEmailProps = {
  readonly donorName: string | null;
  readonly amountGbp: number;
  readonly sessionId: string;
  readonly reward: ConfirmationTier | null;
  readonly unlockedTiers: readonly ConfirmationTier[];
};

const styles = {
  body: {
    backgroundColor: "#f7f7f7",
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    margin: 0,
    padding: 0,
  },
  container: {
    backgroundColor: "#ffffff",
    margin: "0 auto",
    maxWidth: "560px",
    padding: "48px 32px",
  },
  heading: {
    color: "#0a0a0a",
    fontSize: "32px",
    fontWeight: 700,
    letterSpacing: "-0.01em",
    lineHeight: "1.05",
    margin: "0 0 16px",
  },
  preheader: {
    color: "#ea580c",
    fontSize: "12px",
    fontWeight: 600,
    letterSpacing: "0.16em",
    margin: "0 0 16px",
    textTransform: "uppercase" as const,
  },
  paragraph: {
    color: "#2f2f2f",
    fontSize: "16px",
    lineHeight: "1.6",
    margin: "16px 0",
  },
  card: {
    border: "1px solid #d8d8d8",
    margin: "16px 0",
    padding: "24px",
  },
  cardAmount: {
    color: "#0a0a0a",
    fontSize: "24px",
    fontWeight: 700,
    margin: "0 0 8px",
  },
  cardTitle: {
    color: "#0a0a0a",
    fontSize: "16px",
    fontWeight: 500,
    margin: "0 0 8px",
  },
  cardDescription: {
    color: "#4a4a4a",
    fontSize: "14px",
    lineHeight: "1.5",
    margin: 0,
  },
  hr: {
    borderColor: "#ededed",
    margin: "32px 0",
  },
  reference: {
    color: "#8e8e8e",
    fontSize: "12px",
    margin: "8px 0 0",
  },
};

export const DonationConfirmationEmail = ({
  donorName,
  amountGbp,
  sessionId,
  reward,
  unlockedTiers,
}: DonationConfirmationEmailProps): React.ReactElement => {
  const greeting =
    donorName !== null && donorName.length > 0
      ? `Thank you, ${donorName.split(" ")[0]}.`
      : "Thank you.";

  return (
    <Html>
      <Head />
      <Preview>
        Your {formatGbp(amountGbp)} donation supports {PROJECT.title}.
      </Preview>
      <Body style={styles.body}>
        <Container style={styles.container}>
          <Text style={styles.preheader}>{PROJECT.title}</Text>
          <Heading style={styles.heading}>{greeting}</Heading>
          <Text style={styles.paragraph}>
            Your {formatGbp(amountGbp)} donation supports {PROJECT.title}, a
            feature documentary by {PROJECT.creator}. {PROJECT.creditPromise}
          </Text>

          {reward !== null ? (
            <Section>
              <Text style={{ ...styles.preheader, marginTop: 24 }}>
                You selected
              </Text>
              <Section style={styles.card}>
                <Text style={styles.cardAmount}>
                  {formatGbp(reward.amountGbp)}
                </Text>
                <Text style={styles.cardTitle}>{reward.title}</Text>
                <Text style={styles.cardDescription}>{reward.description}</Text>
              </Section>
            </Section>
          ) : null}

          {unlockedTiers.length > 0 ? (
            <Section>
              <Text style={{ ...styles.preheader, marginTop: 24 }}>
                You also unlocked
              </Text>
              {unlockedTiers
                .filter((tier) => reward === null || tier.title !== reward.title)
                .map((tier) => (
                  <Section key={tier.title} style={styles.card}>
                    <Text style={styles.cardAmount}>
                      {formatGbp(tier.amountGbp)}
                    </Text>
                    <Text style={styles.cardTitle}>{tier.title}</Text>
                    <Text style={styles.cardDescription}>
                      {tier.description}
                    </Text>
                  </Section>
                ))}
            </Section>
          ) : null}

          <Hr style={styles.hr} />

          <Text style={{ ...styles.preheader, color: "#0a0a0a" }}>
            What happens next
          </Text>
          <Text style={styles.paragraph}>
            We're keeping every supporter in the loop on production progress. Watch
            your inbox closer to the film's release. In the meantime, follow{" "}
            <a
              href={PROJECT.social.instagram}
              style={{ color: "#0a0a0a", textDecoration: "underline" }}
            >
              @discomfortzonefilm
            </a>{" "}
            on Instagram and Facebook for behind-the-scenes updates.
          </Text>

          <Hr style={styles.hr} />

          <Text style={styles.reference}>Reference: {sessionId}</Text>
          <Text style={styles.reference}>
            Reply to this email at {PROJECT.social.contactEmail}.
          </Text>
        </Container>
      </Body>
    </Html>
  );
};

export default DonationConfirmationEmail;
