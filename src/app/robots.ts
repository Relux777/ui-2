import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap:
      process.env.VERCEL_ENV === "preview"
        ? undefined
        : new URL("/sitemap.xml", SITE_URL).toString(),
  };
}
