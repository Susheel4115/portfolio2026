import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Susheel Kumar | Full-Stack Developer Portfolio",
  description:
    "Portfolio of Gopi Susheel Kumar — Full-Stack Developer specializing in React, Next.js, TypeScript, and Node.js.",
  keywords: [
    "portfolio",
    "developer",
    "react",
    "nextjs",
    "typescript",
    "fullstack",
  ],
  authors: [{ name: "Susheel Kumar" }],
  openGraph: {
    title: "Susheel Kumar | Full-Stack Developer",
    description: "Full-Stack Developer Portfolio — React, Next.js, TypeScript",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-[#0a0f1c] text-gray-300 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
