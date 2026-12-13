import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://tuxstats.org";
  const routes = [
    "",
    "/research",
    "/research/bangladesh-linux-user-survey",
    "/research/global-desktop-environment-taxonomy",
    "/research/university-open-source-readiness-framework",
    "/insights",
    "/community",
    "/about",
    "/collaborate",
    "/privacy",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: "2026-12-13",
    changeFrequency: route === "/insights" || route === "/research" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/research" || route === "/insights" ? 0.9 : 0.7,
  }));
}
