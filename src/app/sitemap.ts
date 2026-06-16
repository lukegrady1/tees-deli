import type { MetadataRoute } from "next";
import { BIZ } from "@/lib/business";

// Required for `output: export` (GitHub Pages static build).
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/catering", "/menu", "/breakfast-pizza", "/contact"];
  return routes.map((path) => ({
    url: `${BIZ.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
