import type { Metadata, Viewport } from "next";
import { Asap, Gelasio } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { nav, site } from "@/lib/content";
import { isLaunched, siteUrl } from "@/lib/url";
import "./globals.css";

const gelasio = Gelasio({ subsets: ["latin", "latin-ext"], style: ["normal", "italic"], variable: "--font-gelasio" });
const asap = Asap({ subsets: ["latin", "latin-ext"], variable: "--font-asap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  robots: isLaunched ? undefined : { index: false, follow: false },
  openGraph: { siteName: `${site.chapterName} of ${site.organization}`, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image" },
  title: {
    default: `${site.chapterName} of ${site.organization}`,
    template: `%s | ${site.chapterName}`,
  },
};

export const viewport: Viewport = { themeColor: "#400020" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${gelasio.variable} ${asap.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-burgundy focus:px-5 focus:py-3 focus:text-white"
        >
          Skip to main content
        </a>
        <Header nav={nav} />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
