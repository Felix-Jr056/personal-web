import type { Metadata } from "next";
import localFont from "next/font/local";
import { Kalnia, League_Spartan, DM_Sans } from "next/font/google";
import "./globals.css";

const barlowSemiCondensed = localFont({
  src: [
    { path: "../../public/fonts/barlow-sc-400.woff2", weight: "400", style: "normal" },
  ],
  variable: "--font-barlow-sc",
  display: "swap",
  fallback: ["Barlow Semi Condensed", "sans-serif"],
});

const kalnia = Kalnia({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-kalnia",
  display: "swap",
});

const leagueSpartan = League_Spartan({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-league-spartan",
  display: "swap",
});

// DM Sans = working fallback for Matahari Sans (commercial — drop the .woff2 in public/fonts/ to use it)
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yunxiao Du · Felix — Integrative Industrial Design Portfolio 2026",
  description:
    "Portfolio of Yunxiao Du (Felix) — product design, interactive design, and field-research-driven prototypes. UW GIX student, currently in TECHIN 510.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${barlowSemiCondensed.variable} ${kalnia.variable} ${leagueSpartan.variable} ${dmSans.variable}`}
    >
      <head>
        <link
          rel="preload"
          href="/fonts/barlow-sc-400.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="overflow-x-hidden">{children}</body>
    </html>
  );
}
