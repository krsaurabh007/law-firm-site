import { practiceAreas, insights } from "@/lib/data";
import { siteConfig } from "@/lib/site-config";

export default function sitemap() {
  const staticRoutes = [
    "",
    "/about",
    "/practice-areas",
    "/achievements",
    "/insights",
    "/contact",
  ].map((route) => ({
    url: `${siteConfig.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  const practiceRoutes = practiceAreas.map((area) => ({
    url: `${siteConfig.siteUrl}/practice-areas/${area.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const insightRoutes = insights.map((post) => ({
    url: `${siteConfig.siteUrl}/insights/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...practiceRoutes, ...insightRoutes];
}
