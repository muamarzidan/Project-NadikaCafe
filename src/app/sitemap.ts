import type { MetadataRoute } from "next";

import { NADIKA_CONFIG } from "@/config/nadika";


export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = NADIKA_CONFIG.siteUrl.replace(/\/$/, "");
  const lastModified = new Date();

  return [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/galeri`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];
};
