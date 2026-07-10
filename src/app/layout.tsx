import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Crystal Farm House — Escape to Nature",
  description:
    "Your private sanctuary of lush gardens, sparkling pools, and unforgettable moments. Perfect for family getaways, celebrations, and serene retreats at Crystal Farm House.",
  keywords: [
    "Crystal Farm House",
    "farmhouse rental",
    "private retreat",
    "family getaway",
    "luxury pool villa",
    "celebration venue",
    "nature escape",
  ],
  authors: [{ name: "Crystal Farm House" }],
  icons: {
    icon: "/images/logo.png",
  },
  openGraph: {
    title: "Crystal Farm House — Escape to Nature",
    description:
      "Your private sanctuary of lush gardens, sparkling pools, and unforgettable moments.",
    siteName: "Crystal Farm House",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
