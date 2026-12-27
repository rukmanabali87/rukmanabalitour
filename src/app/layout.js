import { DM_Sans, Dancing_Script } from "next/font/google";
import Script from "next/script";
import "./assets/css/tailwind.css";
import "./assets/css/materialdesignicons.min.css";
import WhatsappButton from "./components/whatsapp-button";
import { SITE_URL, COMPANY_NAME, GOOGLE_ADS_ID, GOOGLE_TAG_ID } from "@/lib/config";

const dm_sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const dancing_script = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing_script",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Rukmana Bali Tour – Private Bali Tours, Adventure Activities & Tickets",
    template: "%s | Rukmana Bali Tour",
  },
  description:
    "Book private Bali day tours, Nusa Penida island trips, Ubud ATV quad biking, white water rafting, Mount Batur sunrise trekking, and attraction tickets with experienced English-speaking local drivers. Transparent pricing & Pay on the Spot available!",
  keywords: [
    "rukmana bali tour",
    "private bali tour",
    "bali private driver",
    "nusa penida day tour",
    "bali quad atv ubud",
    "ayung river rafting",
    "mount batur sunrise trekking",
    "bali adventure activities",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "Rukmana Bali Tour – Private Bali Tours & Adventure Activities",
    description:
      "Explore Bali stress-free with private English-speaking local drivers, curated day tours, ATV & rafting adventures, and instant online or Pay on the Spot booking.",
    url: SITE_URL,
    siteName: COMPANY_NAME,
    images: [
      {
        url: `${SITE_URL}/images/bg/10.webp`,
        width: 1200,
        height: 630,
        alt: "Rukmana Bali Tour – Private Bali Tours & Activities",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rukmana Bali Tour – Private Bali Tours & Adventure Activities",
    description:
      "Private Bali day tours, Nusa Penida trips, ATV, rafting, and attraction tickets with transparent pricing & Pay on the Spot option.",
    images: [`${SITE_URL}/images/bg/10.webp`],
  },
};

export default function RootLayout({ children }) {
  const primaryTagId = GOOGLE_ADS_ID || GOOGLE_TAG_ID;

  return (
    <html lang="en" className="light scroll-smooth" dir="ltr" suppressHydrationWarning>
      <body
        className={`${dm_sans.variable} ${dancing_script.variable} bg-white`}
        suppressHydrationWarning
      >
        {primaryTagId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${primaryTagId}`}
              strategy="afterInteractive"
            />
            <Script id="google-tag-config" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                ${GOOGLE_ADS_ID ? `gtag('config', '${GOOGLE_ADS_ID}');` : ""}
                ${GOOGLE_TAG_ID ? `gtag('config', '${GOOGLE_TAG_ID}');` : ""}
              `}
            </Script>
          </>
        )}

        {children}

        <WhatsappButton />
      </body>
    </html>
  );
}
