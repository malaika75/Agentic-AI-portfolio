import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Malaika Zahid | Agentic AI Engineer | Building Autonomous AI Agents",
  description: "Agentic AI Engineer from Karachi building autonomous AI agents and digital employees. Specializing in Anthropic Claude, MCP Architecture, RAG systems, and multi-agent orchestration. Open to remote opportunities.",
  keywords: ["Agentic AI", "Autonomous Agents", "Anthropic Claude", "MCP Architecture", "RAG", "AI Engineer", "Remote", "Pakistan"],
  authors: [{ name: "Malaika Zahid" }],
  openGraph: {
    title: "Malaika Zahid | Agentic AI Engineer",
    description: "Building Autonomous AI Agents & Digital Employees that Think, Plan & Execute 24/7",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Malaika Zahid | Agentic AI Engineer",
    description: "Building Autonomous AI Agents & Digital Employees that Think, Plan & Execute 24/7",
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
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
