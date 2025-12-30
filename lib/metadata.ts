import type { Metadata } from "next";

const siteConfig = {
  name: "Pool Cleaning KC",
  description: "Professional pool cleaning, maintenance, and repair services in Overland Park, Johnson County, and the Kansas City metro area.",
  url: "https://poolcleaningkc.com",
  phone: "913-270-0518",
  email: "info@poolcleaningkc.com",
  address: "Overland Park, KS",
};

export function generateMetadata({
  title,
  description,
  path = "",
  keywords = [],
}: {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
}): Metadata {
  const url = `${siteConfig.url}${path}`;
  const fullTitle = path === "" ? title : `${title} | ${siteConfig.name}`;
  
  const defaultKeywords = [
    "pool cleaning",
    "pool maintenance",
    "pool service",
    "Overland Park",
    "Kansas City",
    "Johnson County",
    "pool repair",
    "swimming pool",
  ];

  return {
    title: fullTitle,
    description,
    keywords: [...defaultKeywords, ...keywords],
    authors: [{ name: siteConfig.name }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      title: fullTitle,
      description,
      siteName: siteConfig.name,
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} - Professional Pool Services`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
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
    verification: {
      // Add verification codes when available
      // google: "verification-code",
      // yandex: "verification-code",
    },
  };
}

export { siteConfig };

