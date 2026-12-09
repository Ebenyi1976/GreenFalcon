import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { dict } from "@/lib/text";
import { site } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  // [PLACEHOLDER] After verifying in Google Search Console with the "HTML tag" method,
  // paste the content value here, e.g. verification: { google: "abc123..." }
  // verification: { google: "" },
};

export const viewport: Viewport = {
  themeColor: "#1F4D2B",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <a
          href="#main"
          className="sr-only z-[100] rounded-lg bg-brand px-4 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          {dict.common.skipToContent}
        </a>
        <Header nav={dict.nav} common={dict.common} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer dict={dict} />
        <JsonLd />
      </body>
    </html>
  );
}
