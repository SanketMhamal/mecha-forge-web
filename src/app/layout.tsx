import type { Metadata, Viewport } from "next";
import { Orbitron, Share_Tech_Mono } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const shareTechMono = Share_Tech_Mono({
  subsets: ["latin"],
  variable: "--font-share-tech-mono",
  weight: "400",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0a0e17",
};

export const metadata: Metadata = {
  title: "MECHA FORGE — Variable Frame Assembly System",
  description:
    "Build your own Mecha with the Variable Frame Assembly System. Select parts, customize your loadout, and visualize your creation in a stunning schematic blueprint view.",
  keywords: ["mecha", "builder", "gundam", "assembly", "schematic"],
  authors: [{ name: "sanketmhamal" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${orbitron.variable} ${shareTechMono.variable} antialiased bg-[#0a0e17] text-gray-100`}
      >
        {children}
      </body>
    </html>
  );
}
