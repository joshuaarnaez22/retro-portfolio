import type { Metadata } from "next";
import "./globals.css";
import ParticleBackground from "@/components/three/ParticleBackground";

export const metadata: Metadata = {
  title: "Joshua Arnaez | Full-Stack Developer",
  description:
    "Full-Stack Developer crafting digital experiences with modern web technologies, AI integration, and clean code.",
  keywords: [
    "developer",
    "full-stack",
    "react",
    "next.js",
    "typescript",
    "portfolio",
  ],
  authors: [{ name: "Joshua Arnaez" }],
  openGraph: {
    title: "Joshua Arnaez | Full-Stack Developer",
    description: "Full-Stack Developer crafting digital experiences with code",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased noise scanlines">
        <ParticleBackground />
        {children}
      </body>
    </html>
  );
}
