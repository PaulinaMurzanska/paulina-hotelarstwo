import type { MetadataRoute } from "next";
import data from "@/data/data.json";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: data.profile.website, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
