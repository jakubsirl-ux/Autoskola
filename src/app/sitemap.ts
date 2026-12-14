import type { MetadataRoute } from "next";
import { WEB } from "@/data/site";

/** Mapa stránek pro vyhledávače: /sitemap.xml */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: WEB, changeFrequency: "monthly", priority: 1 },
    { url: `${WEB}/prihlasit-se`, changeFrequency: "yearly", priority: 0.8 },
    { url: `${WEB}/teorie`, changeFrequency: "weekly", priority: 0.6 },
  ];
}
