import React from "react";

interface SEOJsonLdProps {
  machine: {
    id: string;
    name: string;
    model: string;
    imageUrl?: string;
    galleryUrls?: string[];
    company: {
      name: string;
      originCountry: string;
    };
    pricing?: {
      usdMillion?: {
        min: number;
        max: number;
      };
    };
    primaryMetrics?: Array<{
      label: string;
      displayValue: string;
    }>;
  };
}

export default function SEOJsonLd({ machine }: SEOJsonLdProps) {
  const imageUrl = machine.imageUrl || (machine.galleryUrls && machine.galleryUrls[0]) || "";
  const minPrice = machine.pricing?.usdMillion?.min ? machine.pricing.usdMillion.min * 1000000 : 0;
  const maxPrice = machine.pricing?.usdMillion?.max ? machine.pricing.usdMillion.max * 1000000 : 0;

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": machine.name,
    "image": imageUrl,
    "description": `Comprehensive technical specs, dimensions, and real-world size comparisons for the ${machine.name} manufactured by ${machine.company.name}.`,
    "sku": machine.id,
    "brand": {
      "@type": "Brand",
      "name": machine.company.name
    },
    ...(minPrice || maxPrice ? {
      "offers": {
        "@type": "AggregateOffer",
        "priceCurrency": "USD",
        "lowPrice": minPrice,
        "highPrice": maxPrice,
        "offerCount": "1"
      }
    } : {}),
    "additionalProperty": (machine.primaryMetrics || []).map((metric) => ({
      "@type": "PropertyValue",
      "name": metric.label,
      "value": metric.displayValue
    }))
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
}
