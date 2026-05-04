import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Text,
} from "@react-email/components";
import { PROJECT } from "@/lib/project";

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
  preheader: {
    color: "#ea580c",
    fontSize: "12px",
    fontWeight: 600,
    letterSpacing: "0.16em",
    margin: "0 0 16px",
    textTransform: "uppercase" as const,
  },
  heading: {
    color: "#0a0a0a",
    fontSize: "32px",
    fontWeight: 700,
    letterSpacing: "-0.01em",
    lineHeight: "1.05",
    margin: "0 0 16px",
  },
  paragraph: {
    color: "#2f2f2f",
    fontSize: "16px",
    lineHeight: "1.6",
    margin: "16px 0",
  },
  hr: {
    borderColor: "#ededed",
    margin: "32px 0",
  },
  muted: {
    color: "#8e8e8e",
    fontSize: "12px",
    margin: "8px 0 0",
  },
};

export const NewsletterWelcomeEmail = (): React.ReactElement => (
  <Html>
    <Head />
    <Preview>You're following the journey of {PROJECT.title}.</Preview>
    <Body style={styles.body}>
      <Container style={styles.container}>
        <Text style={styles.preheader}>{PROJECT.title}</Text>
        <Heading style={styles.heading}>You're in.</Heading>
        <Text style={styles.paragraph}>
          Thanks for following the journey of {PROJECT.title} — a feature
          documentary by {PROJECT.creator}.
        </Text>
        <Text style={styles.paragraph}>
          {PROJECT.tagline}
        </Text>
        <Text style={styles.paragraph}>
          We'll keep you in the loop on production milestones, screenings, and
          everything in between.
        </Text>
        <Hr style={styles.hr} />
        <Text style={styles.muted}>
          Questions? Reply to this email or reach us at{" "}
          {PROJECT.social.contactEmail}.
        </Text>
      </Container>
    </Body>
  </Html>
);

export default NewsletterWelcomeEmail;
