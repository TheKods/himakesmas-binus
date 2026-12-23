import type { MetadataRoute } from "next";
import { articles } from "@/data/articles";
import { activities } from "@/data/activities";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://himakesmas-binus.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/vision-mission",
    "/organization",
    "/gallery",
    "/news",
    "/activities",
    "/contact",
  ].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: now,
    changeFrequency: (route === "" ? "weekly" : "monthly") as
      | "weekly"
      | "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  const articleRoutes = articles.map((article) => ({
    url: `${siteUrl}/news/${article.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const activityRoutes = activities.map((activity) => ({
    url: `${siteUrl}/activities/${activity.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...articleRoutes, ...activityRoutes];
}
