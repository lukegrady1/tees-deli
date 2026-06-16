import type { MetadataRoute } from "next";
import { BIZ } from "@/lib/business";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/catering", "/menu", "/breakfast-pizza", "/contact"];
  return routes.map((path) => ({
    url: `${BIZ.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
