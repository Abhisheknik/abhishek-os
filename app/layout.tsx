import "./globals.css";
import type { Metadata } from "next";
import {
  Instrument_Serif,
  Inter,
  JetBrains_Mono,
  Cormorant_Garamond,
} from "next/font/google";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-shayari",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://abhishek-os-rust.vercel.app"),
  title: "Abhishek Nikam | Full Stack .NET Engineer",
  description:
    "Full Stack Software Engineer with 2+ years of experience building enterprise .NET 8/9 and Angular 19 applications, sketching, writing shayari, and listening to ghazals after hours.",
  openGraph: {
    title: "Abhishek Nikam | Full Stack .NET Engineer",
    description:
      "Building resilient backend systems & thoughtful digital experiences. C# / .NET 8 & 9 • Angular 19.",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`dark scroll-smooth ${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable} ${cormorantGaramond.variable}`}
    >
      <body
        suppressHydrationWarning
        className="font-sans antialiased selection:bg-amber-500/25 selection:text-amber-200"
      >
        {children}
      </body>
    </html>
  );
}
