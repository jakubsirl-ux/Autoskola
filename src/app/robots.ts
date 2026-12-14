import type { MetadataRoute } from "next";
import { WEB } from "@/data/site";

/** /robots.txt: vše povoleno kromě zkušebních stránek s návrhy */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/navrhy-" },
    sitemap: `${WEB}/sitemap.xml`,
  };
}
