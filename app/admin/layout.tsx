import type { Metadata } from "next";
import { Inter, Noto_Sans_Devanagari } from "next/font/google";
import "../globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const notoDev = Noto_Sans_Devanagari({ subsets: ["devanagari", "latin"], weight: ["400", "500", "600", "700"], variable: "--font-noto-dev", display: "swap" });

export const metadata: Metadata = {
  title: "Admin — Mayor's Office Website",
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${notoDev.variable}`}>
      <body className="min-h-screen bg-ink-50 antialiased">{children}</body>
    </html>
  );
}
