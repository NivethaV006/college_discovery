import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AppShell from "@/components/AppShell";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "CollegeDiscover | College Search, Comparison & Predictor",
  description: "Find the best colleges in India. Search by fees, placement packages, ratings, location. Compare colleges side-by-side, use our admission predictor, and engage in discussions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-slate-50 flex flex-col text-slate-900">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
