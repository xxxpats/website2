import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["400", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "xxxpats | Modern Restaurant & Travel Blog",
  description: "Discover extraordinary dining experiences and travel adventures around the world. Culinary journeys, hidden gems, and breathtaking destinations.",
  keywords: ["xxxpats", "restaurant reviews", "travel blog", "culinary experiences", "food blog", "travel destinations"],
  openGraph: {
    title: "xxxpats | Modern Restaurant & Travel Blog",
    description: "Discover extraordinary dining experiences and travel adventures around the world",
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
        className={`${inter.variable} ${cormorant.variable} font-sans dark:bg-zinc-950 dark:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
