import type { Metadata } from "next";
import { Mrs_Saint_Delafield } from "next/font/google";
import "./globals.css";

// Handwritten face for the signature under the hero quote.
const signature = Mrs_Saint_Delafield({
  weight: "400",
  subsets: ["latin"],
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
      <body>{children}</body>
    </html>
  );
}
