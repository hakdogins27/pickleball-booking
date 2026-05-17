import type { Metadata, Viewport } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({ 
  subsets: ["latin"], 
  variable: '--font-outfit' 
});

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"], 
  variable: '--font-mono' 
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "SAM | Engineering Automation Portfolio",
  description: "A high-performance technical showcase of AI agent orchestration. Powered by Groq Llama-3.3-70b and n8n, SAM demonstrates production-grade automation architecture, real-time tool use, and multi-agent logic chains.",
  keywords: ["AI Automation", "n8n", "Groq", "Llama 3.3", "Agentic Workflows", "Software Engineering Portfolio"],
  authors: [{ name: "SAM Lead Engineer" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${jetbrainsMono.variable}`}>
      <body className={outfit.className}>{children}</body>
    </html>
  );
}
