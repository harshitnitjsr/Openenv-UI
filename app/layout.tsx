import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CyberSelfPlay — Team Neuron · OpenEnv Hackathon",
  description:
    "Team Neuron: interactive Blue vs Red cockpit for CyberSelfPlay on Hugging Face (OpenEnv WebSocket). Long-horizon cyber defense POSG.",
  keywords: [
    "CyberSelfPlay",
    "OpenEnv",
    "Reinforcement Learning",
    "Cyber Defense",
    "Self-Play",
    "PFSP",
    "PSRO",
    "Long-Horizon Reasoning",
    "Red Team",
    "Blue Team",
    "AI Security",
  ],
  authors: [{ name: "CyberSelfPlay" }],
  openGraph: {
    title: "CyberSelfPlay — Autonomous Red vs Blue Cyber Defense AI",
    description:
      "Self-improving cybersecurity agents trained in a long-horizon, partially-observable two-player game.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--color-bg-base)] text-[#e6e9f5] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
