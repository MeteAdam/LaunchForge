import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const heading = Outfit({
  subsets: ["latin"],
  variable: "--font-heading",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "LaunchForge - Enterprise Next.js SaaS Starter Kit",
  description:
    "Launch your SaaS in days with Next.js 14, Multi-Tenancy, NextAuth v5, Stripe/Lemon Squeezy Billing, and Multi-Provider AI Streaming (Gemini / OpenAI / Anthropic).",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${sans.variable} ${heading.variable} ${mono.variable} min-h-screen bg-canvas text-foreground selection:bg-sky-500/20 selection:text-sky-200 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
