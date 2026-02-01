import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import Header from "@/components/organisms/Header";
import Footer from "@/components/organisms/Footer";
import CartSyncProvider from "@/components/providers/CartSyncProvider";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Nam's Ropa - Quiet Luxury Redefined",
  description:
    "Quality apparel made with care for the artisan's skill and the beauty of nature. Sustainable fashion for a better future.",
  keywords: ["fashion", "sustainable", "luxury", "apparel", "clothing"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${montserrat.variable} antialiased min-h-screen flex flex-col font-sans`}
      >
        <CartSyncProvider />
          <Header />
          <main className="flex-1 pt-8 pb-8">{children}</main>
          <Footer />
      </body>
    </html>
  );
}
