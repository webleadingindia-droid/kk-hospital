import type { MetadataRoute } from "next";
import { hospital } from "@/data/hospital";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] }, sitemap: `${hospital.siteUrl}/sitemap.xml` };
}
