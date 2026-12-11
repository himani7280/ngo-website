import type { MetadataRoute } from "next";
import { absoluteUrl, programs, blogVariant, eventsVariant, allMembers } from "@/data/siteData";

const statics = ["/", "/about", "/our-story", "/mission-vision", "/team", "/partners", "/careers", "/programs", "/projects", "/impact", "/success-stories", "/reports", "/volunteer", "/sponsor-a-child", "/donate", "/events", "/gallery", "/blog", "/media", "/faq", "/contact", "/privacy-policy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const items = [
    ...statics.map((p) => ({ url: absoluteUrl(p), priority: p === "/" ? 1 : p === "/donate" ? 0.9 : 0.7, changeFrequency: "monthly" as const })),
    ...programs.map((p) => ({ url: absoluteUrl(`/programs/${p.slug}`), priority: 0.8, changeFrequency: "monthly" as const })),
    ...blogVariant.items.map((p) => ({ url: absoluteUrl(`/blog/${p.slug}`), priority: 0.6, changeFrequency: "yearly" as const })),
    ...eventsVariant.items.map((e) => ({ url: absoluteUrl(`/events/${e.slug}`), priority: 0.6, changeFrequency: "monthly" as const })),
    ...allMembers().map((m) => ({ url: absoluteUrl(`/team/${m.id}`), priority: 0.4, changeFrequency: "yearly" as const }))
  ];
  return items.map((i) => ({ ...i, lastModified: now }));
}
