// JSON-LD Schema generators for SEO

import type { FAQItem } from "./faq-data";

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://poolcleaningkc.com/#organization",
  "name": "Pool Cleaning KC",
  "alternateName": "Overland Park Pool Cleaning",
  "description": "Professional pool cleaning, maintenance, and repair services in Overland Park, Johnson County, and the Kansas City metro area.",
  "url": "https://poolcleaningkc.com",
  "telephone": "+1-913-270-0518",
  "email": "info@poolcleaningkc.com",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Overland Park",
    "addressRegion": "KS",
    "postalCode": "66212",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "38.9822",
    "longitude": "-94.6708"
  },
  "areaServed": [
    {
      "@type": "City",
      "name": "Overland Park",
      "sameAs": "https://en.wikipedia.org/wiki/Overland_Park,_Kansas"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Johnson County"
    },
    {
      "@type": "City",
      "name": "Kansas City"
    },
    {
      "@type": "City",
      "name": "Leawood"
    },
    {
      "@type": "City",
      "name": "Olathe"
    },
    {
      "@type": "City",
      "name": "Prairie Village"
    }
  ],
  "serviceType": [
    "Pool Cleaning",
    "Pool Maintenance",
    "Pool Opening",
    "Pool Closing",
    "Pool Renovation",
    "Pool Repair",
    "Tile Cleaning",
    "Chemical Balancing"
  ],
  "priceRange": "$$",
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "08:00",
      "closes": "18:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Saturday",
      "opens": "09:00",
      "closes": "14:00"
    }
  ],
  "sameAs": [
    "https://www.facebook.com/poolcleaningkc",
    "https://www.instagram.com/poolcleaningkc"
  ]
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://poolcleaningkc.com/#website",
  "url": "https://poolcleaningkc.com",
  "name": "Pool Cleaning KC",
  "description": "Professional pool cleaning and maintenance services in Overland Park and Kansas City",
  "publisher": {
    "@id": "https://poolcleaningkc.com/#organization"
  }
};

export function generateServiceSchema(service: {
  name: string;
  description: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": service.name,
    "provider": {
      "@id": "https://poolcleaningkc.com/#organization"
    },
    "name": service.name,
    "description": service.description,
    "url": service.url,
    "areaServed": {
      "@type": "AdministrativeArea",
      "name": "Johnson County, Kansas"
    }
  };
}

export function generateFAQSchema(faqs: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };
}

export const reviewSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://poolcleaningkc.com/#reviews",
  "name": "Pool Cleaning KC",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "127",
    "bestRating": "5",
    "worstRating": "1"
  },
  "review": [
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Sarah M."
      },
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5"
      },
      "reviewBody": "Excellent service! They keep our pool crystal clear all season long. Highly recommend Pool Cleaning KC!"
    },
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Mike T."
      },
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5"
      },
      "reviewBody": "Professional, reliable, and affordable. Best pool service in Overland Park!"
    }
  ]
};

