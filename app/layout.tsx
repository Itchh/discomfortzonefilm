import type { Metadata } from "next";
import { Genos } from "next/font/google";
import localFont from "next/font/local";
import { Toaster } from "sonner";
import { PageCurtain } from "@/components/ui/PageCurtain";
import { DonateChipLoader } from "@/components/site/DonateChipLoader";
import { DonateChipGate } from "@/components/site/DonateChipGate";
import { CookieNotice } from "@/components/site/CookieNotice";
import { HeroIdleProvider } from "@/lib/hero-idle-context";
import { LenisProvider } from "@/lib/lenis-context";
import "./globals.css";

const genos = Genos({
  variable: "--font-genos",
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});

// DM Sans variable font self-hosted from googlefonts/dm-fonts: the Google Fonts
// CDN strips stylistic sets (ss01–ss10), so we serve the source file to keep
// the alt-a/g/u/y/numbers glyph features.
const dmSans = localFont({
  variable: "--font-dm-sans",
  display: "swap",
  src: [
    {
      path: "../public/fonts/DMSans-Variable.woff2",
      style: "normal",
      weight: "100 1000",
    },
  ],
});

export const metadata: Metadata = {
  title: {
    default: "Discomfort Zone · A documentary by James Bowers",
    template: "%s · Discomfort Zone",
  },
  description:
    "An observational documentary about Ricky Banner, a former Sergeant in the Irish Guards, who turned trauma into a mission to support men's mental health.",
  openGraph: {
    title: "Discomfort Zone",
    description:
      "An observational documentary about Ricky Banner, a former Sergeant in the Irish Guards.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): React.ReactElement {
  return (
    <html
      lang="en"
      className={`${genos.variable} ${dmSans.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <LenisProvider>
          <HeroIdleProvider>
            <PageCurtain />
            {children}
            <DonateChipGate>
              <DonateChipLoader />
            </DonateChipGate>
            <CookieNotice />
            <Toaster
              position="bottom-right"
              theme="light"
              duration={5000}
              toastOptions={{ unstyled: true, classNames: { toast: "dz-toast" } }}
            />
          </HeroIdleProvider>
        </LenisProvider>
      </body>
    </html>
  );
}
