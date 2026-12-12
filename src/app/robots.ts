import type { MetadataRoute } from "next";

import { NADIKA_CONFIG } from "@/config/nadika";


export default function robots(): MetadataRoute.Robots {
  const baseUrl = NADIKA_CONFIG.siteUrl.replace(/\/$/, "");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
};
