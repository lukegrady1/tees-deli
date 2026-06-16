import type { MetadataRoute } from "next";
import { BIZ } from "@/lib/business";

// Required for `output: export` (GitHub Pages static build).
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${BIZ.url}/sitemap.xml`,
  };
}
