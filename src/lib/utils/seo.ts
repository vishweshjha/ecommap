import { Metadata } from "next";

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  noIndex?: boolean;
}

/**
 * Generate SEO metadata for pages
 */
export function generateSEO({
  title,
  description,
  canonical,
  ogImage = "/og-image.jpg",
  noIndex = false,
}: SEOProps): Metadata {
  const siteName = "Nam's Ropa";
  const fullTitle = `${title} | ${siteName}`;

  return {
    title: fullTitle,
    description,
    ...(noIndex && { robots: "noindex, nofollow" }),
    openGraph: {
      title: fullTitle,
      description,
      siteName,
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      ...(canonical && { url: canonical }),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
    ...(canonical && {
      alternates: {
        canonical,
      },
    }),
  };
}

/**
 * Generate JSON-LD structured data for products
 */
export function generateProductSchema(product: {
  name: string;
  description: string;
  price: number;
  image: string;
  rating?: number;
  reviewCount?: number;
  inStock: boolean;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.image,
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "USD",
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
    },
    ...(product.rating &&
      product.reviewCount && {
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: product.rating,
          reviewCount: product.reviewCount,
        },
      }),
  };
}
