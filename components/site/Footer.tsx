import Link from "next/link";
import Image from "next/image";
import logoWhite from "@/public/logo-white.png";
import { Container } from "@/components/ui/Container";
import { PROJECT } from "@/lib/project";
import { NewsletterSignUp } from "@/components/site/NewsletterSignUp";

const SOCIAL_ICON_CLASS =
  "h-6 w-6 transition-opacity duration-200 group-hover:opacity-70";

const InstagramIcon = (): React.ReactElement => (
  <svg
    aria-hidden
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={SOCIAL_ICON_CLASS}
  >
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" />
  </svg>
);

const FacebookIcon = (): React.ReactElement => (
  <svg
    aria-hidden
    viewBox="0 0 24 24"
    fill="currentColor"
    className={SOCIAL_ICON_CLASS}
  >
    <path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.7c0-.9.3-1.6 1.6-1.6h1.7V4.2c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.4V14h2.7v8h3.4Z" />
  </svg>
);

const MailIcon = (): React.ReactElement => (
  <svg
    aria-hidden
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={SOCIAL_ICON_CLASS}
  >
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3.5 6.5 8.5 7 8.5-7" />
  </svg>
);

export const Footer = (): React.ReactElement => (
  <footer className="bg-ink py-16 text-paper">
    <Container width="wide">
      <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
        <div>
          <NewsletterSignUp />
          <Image
            src={logoWhite}
            alt="Discomfort Zone"
            className="mt-8 w-full min-w-[160px] max-w-[250px]"
            style={{ height: "auto" }}
          />
        </div>

        <div className="flex items-center gap-5">
          <a
            href={PROJECT.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="group"
          >
            <InstagramIcon />
          </a>
          <a
            href={PROJECT.social.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="group"
          >
            <FacebookIcon />
          </a>
          <a
            href={`mailto:${PROJECT.social.contactEmail}`}
            aria-label={`Email ${PROJECT.social.contactEmail}`}
            className="group"
          >
            <MailIcon />
          </a>
        </div>
      </div>

      <div className="mt-16 flex flex-col gap-3 border-t border-grey-700 pt-6 font-sans text-[12px] text-grey-400 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Discomfort Zone Film.</p>
        <Link
          href="/cookies"
          className="text-grey-400 transition-colors hover:text-paper"
        >
          Cookie policy
        </Link>
      </div>
    </Container>
  </footer>
);
