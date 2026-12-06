import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "./site";

type PageMetadataOptions = {
  path: string;
  title: string;
  description: string;
  index?: boolean;
};

export function createPageMetadata({
  path,
  title,
  description,
  index = true,
}: PageMetadataOptions): Metadata {
  const url = new URL(path, SITE_URL);
  const image = new URL("/opengraph-image", SITE_URL);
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
          url: image,
          width: 1200,
          height: 630,
          alt: "RenDit UI — компонентная система и CSS-движок",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
