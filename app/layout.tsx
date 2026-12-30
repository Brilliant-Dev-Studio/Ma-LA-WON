import { Suspense } from "react";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./site.css";
import SiteFrame from "./site-frame";
import { viewer } from "./account";
import { Account } from "./account-context";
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

async function Session({ children }: { children: React.ReactNode }) {
  const user = await viewer();
  return (
    <Account value={user} key={user?.id ?? "guest"}>
      {children}
    </Account>
  );
}
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={signature.variable}>
      <body id="home">
        <Suspense fallback={null}>
          <Session>
            <SiteFrame footer={<Footer />}>{children}</SiteFrame>
          </Session>
        </Suspense>
      </body>
    </html>
  );
}
