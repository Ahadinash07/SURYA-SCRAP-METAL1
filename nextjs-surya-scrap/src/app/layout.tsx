import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "SURYA SCRAP METAL - Besi Buruk Surya | Surya Wealth Sdn. Bhd.",
  description: "Besi Buruk Surya is a trusted licensed scrap metal buyer in Malaysia. We buy all types of metals at competitive prices with free transportation and instant cash payment.",
  keywords: "scrap metal, besi buruk, copper, aluminium, stainless steel, zinc, battery, brass, Kuala Lumpur, Selangor, Malaysia",
  authors: [{ name: "Surya Wealth Sdn. Bhd." }],
  openGraph: {
    title: "SURYA SCRAP METAL - Besi Buruk Surya",
    description: "Your Scrap Metal is Our Treasure at Surya Wealth",
    type: "website",
    locale: "en_MY",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
