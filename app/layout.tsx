import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import { Header, Footer } from "@/components";
import Script from "next/script";
import { organizationSchema, websiteSchema, reviewSchema } from "@/lib/schema";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Pool Cleaning KC | Professional Pool Service in Overland Park & Kansas City",
    template: "%s | Pool Cleaning KC",
  },
  description:
    "Expert pool cleaning, maintenance, openings & closings in Overland Park, Johnson County. Licensed & insured pool professionals. Call 913-270-0518 for a free quote.",
  keywords: [
    "pool cleaning",
    "pool maintenance",
    "pool service",
    "Overland Park",
    "Kansas City",
    "Johnson County",
    "pool repair",
    "pool opening",
    "pool closing",
    "swimming pool",
  ],
  authors: [{ name: "Pool Cleaning KC" }],
  creator: "Pool Cleaning KC",
  publisher: "Pool Cleaning KC",
  metadataBase: new URL("https://poolcleaningkc.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://poolcleaningkc.com",
    title: "Pool Cleaning KC | Professional Pool Service in Overland Park & Kansas City",
    description:
      "Expert pool cleaning, maintenance, openings & closings in Overland Park, Johnson County. Licensed & insured pool professionals.",
    siteName: "Pool Cleaning KC",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Pool Cleaning KC - Professional Pool Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pool Cleaning KC | Professional Pool Service",
    description:
      "Expert pool cleaning, maintenance, openings & closings in Overland Park, Johnson County.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${outfit.variable} ${inter.variable} antialiased bg-white text-gray-900`}
      >
        {/* JSON-LD Structured Data */}
        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <Script
          id="website-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
        <Script
          id="review-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(reviewSchema),
          }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
