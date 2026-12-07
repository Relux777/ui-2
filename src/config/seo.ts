import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "./site";

type PageMetadataOptions = {
  path: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  index?: boolean;
};

export function createPageMetadata({
  path,
  title,
  description,
  image = "/opengraph-image",
  imageAlt = "RenDit UI — дизайн-система и CSS-движок для React",
  index = true,
}: PageMetadataOptions): Metadata {
  const url = new URL(path, SITE_URL);
  const imageUrl = new URL(image, SITE_URL);
  const shouldIndex = index && process.env.VERCEL_ENV !== "preview";

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    robots: {
      index: shouldIndex,
      follow: true,
    },
    openGraph: {
      type: "website",
      locale: "ru_RU",
      siteName: SITE_NAME,
      url,
      title,
      description,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: imageUrl, alt: imageAlt }],
    },
  };
}
