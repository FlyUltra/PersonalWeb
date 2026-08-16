import type { Metadata } from "next";
import {Baloo_2, Poppins, Space_Grotesk} from "next/font/google";
import "./globals.css";

const baloo = Baloo_2({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-baloo",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin', 'latin-ext'], // latin-ext pro českou diakritiku!
  variable: '--font-space-grotesk',
});

const SITE_URL = "https://filipzeman.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Filip Zeman - Software Engineer & Founder",
    template: "%s | Filip Zeman",
  },
  description:
    "Filip Zeman - software engineer and founder building scalable backend systems, custom infrastructure, and digital products.",
  keywords: [
    "Filip Zeman",
    "Software Engineer",
    "Founder",
    "Backend",
    "Infrastructure",
    "Liumy",
  ],
  authors: [{ name: "Filip Zeman" }],
  creator: "Filip Zeman",
  alternates: { canonical: "/" },
  icons: { icon: "/icon.png", apple: "/icon.png" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Filip Zeman",
    title: "Filip Zeman - Software Engineer & Founder",
    description:
      "Building scalable backend systems, custom infrastructure, and digital products.",
    images: [{ url: "/hero.png", width: 1200, height: 630, alt: "Filip Zeman" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Filip Zeman - Software Engineer & Founder",
    description:
      "Building scalable backend systems, custom infrastructure, and digital products.",
    images: ["/hero.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${baloo.variable} ${poppins.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
