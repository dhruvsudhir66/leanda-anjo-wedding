import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Allura } from "next/font/google";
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

export const metadata: Metadata = {
  metadataBase: new URL("https://anjo-leanda-wedding.wyvernstack.com"),

  title: "Anjo & Leanda | Wedding Invitation",
  description:
    "A celebration of love, family and forever. Join Anjo and Leanda as they begin their next chapter.",

  openGraph: {
    title: "Anjo & Leanda | Wedding Invitation",
    description: "A celebration of love, family and forever.",
    type: "website",
    url: "https://anjo-leanda-wedding.wyvernstack.com",
    images: [
      {
        url: "/images/wedding-share-v2.png",
        width: 1200,
        height: 630,
        alt: "Anjo & Leanda | Wedding Invitation",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Anjo & Leanda | Wedding Invitation",
    description: "A celebration of love, family and forever.",
    images: ["/images/wedding-share-v2.png"],
  },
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