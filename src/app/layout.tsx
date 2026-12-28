import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  DM_Sans,
  Allura,
} from "next/font/google";
import "./globals.css";
import { MusicProvider } from "@/components/providers/MusicProvider";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-editorial",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const allura = Allura({
  subsets: ["latin"],
  variable: "--font-script-initial",
  display: "swap",
  weight: "400",
});

// Your actual deployed website URL
const siteUrl = "https://anjo-leanda-wedding.wyvernstack.com";

// Absolute Open Graph image URL
const shareImage =
  "https://anjo-leanda-wedding.wyvernstack.com/images/og-betrothal-collage.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Anjo & Leanda | Wedding Invitation",
    template: "%s | Anjo & Leanda",
  },

  description:
    "A celebration of love, family and forever. Join Anjo and Leanda as they begin their next chapter.",

  applicationName: "Anjo & Leanda | Wedding Invitation",

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Anjo & Leanda",

    title: "The Wedding of Anjo & Leanda",

    description:
      "With grateful hearts, Anjo and Leanda invite you to celebrate their wedding. We would love to have you with us on this special occasion.",

    images: [
      {
        url: shareImage,
        width: 1200,
        height: 630,
        alt: "The Wedding of Anjo & Leanda",
        type: "image/jpg",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "The Wedding of Anjo & Leanda",

    description:
      "You are warmly invited to celebrate the wedding of Anjo and Leanda.",

    images: [
      {
        url: shareImage,
        alt: "The Wedding of Anjo & Leanda",
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#202E25",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${cormorant.variable} ${dmSans.variable} ${allura.variable}`}
      >
        <MusicProvider>{children}</MusicProvider>
      </body>
    </html>
  );
}