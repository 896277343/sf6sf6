
import { T, TV } from "@/components/i18n/text";
import React from "react";
import Script from "next/script";
import "../globals.css";
import "./products/product-detail.css";
import "@fontsource/pt-sans/latin-400.css";
import "@fontsource/pt-sans/latin-700.css";
import "@fontsource/russo-one/latin-400.css";

import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { I18nProvider } from "@/components/i18n/provider";
import { getPublishedLocales, isLocale } from "@/lib/i18n/config";
import { messages } from "@/lib/i18n/messages";
import sourceCatalog from "@/messages/source.json";
import { translateCatalog } from "@/lib/transposh";
import { notFound } from "next/navigation";

import { siteConfig } from "@/site.config";

import type { Metadata } from "next";

// Always revalidate page HTML at the server. Versioned Next.js assets and
// public images keep their own long-lived cache headers, but customers should
// never be left on an old landing-page document after a deployment.
export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: {
    default: siteConfig.site_name,
    template: "%s | " + siteConfig.site_name,
  },
  description: siteConfig.site_description,
  keywords: ["SF6 gas equipment", "SF6 leak detector", "SF6 gas analyzer", "SF6 service cart", "SF6 gas recovery"],
  authors: [{ name: siteConfig.brand.legalName }],
  metadataBase: new URL(siteConfig.site_domain),
  openGraph: {
    type: "website",
    title: siteConfig.site_name,
    description: siteConfig.site_description,
    siteName: siteConfig.site_name,
    images: [{
      url: "/pics/products/SF6-handling-h.webp",
      width: 1200,
      height: 630,
      alt: siteConfig.site_name,
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.site_name,
    description: siteConfig.site_description,
    images: ["/pics/products/SF6-handling-h.webp"],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export function generateStaticParams() {
  return getPublishedLocales().map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const catalog = await translateCatalog(sourceCatalog, locale);
  const availableLocales = getPublishedLocales();
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} suppressHydrationWarning>
      <head />
      <body className="min-h-screen font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-slate-900 focus:shadow-lg"
        >
          {messages[locale].skip}
        </a>
        <I18nProvider locale={locale} availableLocales={availableLocales} catalog={catalog}>
          <Nav />
          <main id="main-content">{<TV>{children}</TV>}</main>
          <Footer />
        </I18nProvider>
        <Script id="tawk-to-live-chat" strategy="afterInteractive">{`
          var Tawk_API = Tawk_API || {}, Tawk_LoadStart = new Date();
          (function () {
            var s1 = document.createElement('script');
            var s0 = document.getElementsByTagName('script')[0];
            s1.async = true;
            s1.src = 'https://embed.tawk.to/67ce8e9cec6c18190fe222e8/1ilvdq5e0';
            s1.charset = 'UTF-8';
            s1.setAttribute('crossorigin', '*');
            s0.parentNode.insertBefore(s1, s0);
          })();
        `}</Script>
      </body>
    </html>
  );
}
