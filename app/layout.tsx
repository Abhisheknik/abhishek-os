import "./globals.css";
import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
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
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://abhishek-os-rust.vercel.app"
  ),
  title: "Abhishek Waman Nikam | Full-Stack .NET & AI-Assisted Engineer",
  description:
    "Interactive 6-key 3D mechanical macro-pad portfolio of Abhishek Nikam. Full-Stack .NET 8/9, Angular 19, PostgreSQL, SQL Server, and AI-assisted systems.",
  openGraph: {
    title: "Abhishek Waman Nikam | Full-Stack .NET & AI-Assisted Engineer",
    description:
      "Interactive 6-key 3D mechanical macro-pad portfolio. .NET 9, Angular 19, VigilHook, and iMocha enterprise systems.",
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
      className={`scroll-smooth ${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="font-sans antialiased bg-[#EAE7E1] text-[#1F1D1A] selection:bg-[#B83A2D]/15 selection:text-[#B83A2D]"
      >
        {children}
      </body>
    </html>
  );
}
