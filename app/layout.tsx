import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "K — Luxury Redefined",
  description: "Experience unparalleled luxury and sophistication with K. Where elegance meets innovation.",
  keywords: ["luxury", "premium", "exclusive", "elegant", "sophisticated"],
  authors: [{ name: "K" }],
  openGraph: {
    title: "K — Luxury Redefined",
    description: "Experience unparalleled luxury and sophistication",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className="font-sans antialiased bg-black text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
