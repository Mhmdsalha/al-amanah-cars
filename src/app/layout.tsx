import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Tajawal } from "next/font/google";
import { ChatWidget } from "@/components/chat/chat-widget";
import { siteName, siteUrl } from "@/lib/site";
import "./globals.css";

const headingFont = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const bodyFont = Tajawal({
  subsets: ["arabic"],
  weight: ["400", "500", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  description: "سيارات ألمانية وكورية وكهربائية مختارة في عمّان، مع السعر والممشى والصور لكل سيارة.",
  metadataBase: new URL(siteUrl),
  openGraph: { locale: "ar_JO", siteName, type: "website" },
  title: { default: siteName, template: `%s | ${siteName}` },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <body>
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        {children}
        {process.env.GEMINI_API_KEY?.trim() ? <ChatWidget /> : null}
      </body>
    </html>
  );
}
