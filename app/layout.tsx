import { Suspense } from "react";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./site.css";
import Navigation from "./navigation";
import Footer from "./footer";

// Handwritten face for the signature under the hero quote.
const signature = localFont({
  weight: "400",
  src: "./fonts/mrs-saint-delafield-latin.woff2",
  variable: "--font-signature",
});

export const metadata: Metadata = {
  icons: { icon: "/icon.svg" },
  title: "Ma La Won | Trading & Education",
  description:
    "Learn about trading, discipline and responsible decision-making with Ma La Won.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={signature.variable}>
      <body id="home">
        <Suspense fallback={null}>
          <Navigation />
        </Suspense>
        {children}
        <Footer />
      </body>
    </html>
  );
}
