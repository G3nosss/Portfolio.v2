import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AR3S — Hardware Engineer & Creative Developer",
  description:
    "Building at the intersection of embedded systems and software. Specialized in STM32, IoT, and high-performance web interfaces.",
  keywords: ["AR3S", "embedded systems", "firmware engineer", "creative developer", "STM32", "IoT"],
  authors: [{ name: "AR3S" }],
  openGraph: {
    title: "AR3S — Hardware Engineer & Creative Developer",
    description: "Building at the intersection of embedded systems and software.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Fontshare: Clash Display & Satoshi */}
        <link href="https://api.fontshare.com/v2/css?f[]=clash-display@600,700&f[]=satoshi@400,500&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-[#050508] text-[#f0f0f5] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
