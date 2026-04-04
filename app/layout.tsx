import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#0a0f1c] text-gray-300 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
