import type { Metadata } from "next";
import { DM_Sans, Fraunces, Syne } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap"
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap"
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Menu360° - QR Menus with 360° Dish Views",
  description:
    "Menu360° helps restaurants launch QR-based digital menus with 360° dish previews, AR table moments, live ordering, themes, QR codes, and dashboards."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${syne.variable} ${fraunces.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
